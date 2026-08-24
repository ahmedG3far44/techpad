import userModel, { IUser, UserProvider } from "../models/user";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import orderModel from "../models/order";
import { IAddress } from "../utils/types";
import {
  buildOtpRecord,
  canRequestNewOtp,
  checkOtp,
  generateOtp,
  normalizeEgyptianPhone,
} from "./otpService";
import { sendOtpEmail } from "./emailService";
import { sendOtpSms } from "./smsService";
import { verifyGoogleIdToken } from "./socialAuthService";
import { attachOrderThumbnails } from "./orderThumbnailService";

interface RegisterParams {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const buildUserResponse = (user: IUser) => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  phone: user.phone,
  profileImage: user.profileImage,
  isAdmin: user.isAdmin,
  provider: user.provider,
  emailVerified: user.emailVerified,
  phoneVerified: user.phoneVerified,
  addresses: user.addresses,
});

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: RegisterParams) => {
  const findUser = await userModel.findOne({ email });

  if (findUser) {
    return { data: "user is already exist!!", statusCode: 400 };
  }

  if (!password) {
    return { data: "password is required!!", statusCode: 400 };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await userModel.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
  });

  const userPayload = {
    id: newUser.id,
    firstName,
    lastName,
    email,
    isAdmin: newUser.isAdmin,
    provider: newUser.provider,
    emailVerified: newUser.emailVerified,
    phoneVerified: newUser.phoneVerified,
  };
  const token = generateToken(userPayload);

  return {
    data: {
      user: buildUserResponse(newUser),
      token,
    },
    statusCode: 201,
  };
};

interface LoginParams {
  email: string;
  password: string;
}
export const login = async ({ email, password }: LoginParams) => {
  const findUser = await userModel.findOne({ email });

  if (!findUser) {
    return { data: "this user not found!!", statusCode: 400 };
  }

  if (findUser.provider === UserProvider.GOOGLE) {
    return {
      data: "This account uses Google sign-in. Please continue with Google.",
      statusCode: 400,
    };
  }

  if (findUser.status === "blocked") {
    return { data: "Your account has been blocked!!", statusCode: 403 };
  }

  const correctPasswords = await bcrypt.compare(password, findUser.password);

  if (!correctPasswords) {
    return { data: "your email or password is wrong!!", statusCode: 400 };
  }

  const userPayload = {
    id: findUser.id,
    firstName: findUser.firstName,
    lastName: findUser.lastName,
    email,
    isAdmin: findUser.isAdmin,
    provider: findUser.provider,
    emailVerified: findUser.emailVerified,
    phoneVerified: findUser.phoneVerified,
  };

  const token = generateToken(userPayload);
  return {
    data: {
      user: buildUserResponse(findUser),
      token,
    },
    statusCode: 200,
  };
};

/* --- EMAIL VERIFICATION --- */

interface SendEmailOtpParams {
  userId: string;
}

export const sendEmailOtp = async ({ userId }: SendEmailOtpParams) => {
  try {
    const user = await userModel.findById(userId).select("+emailOtp");
    if (!user) {
      return { data: "User not found", statusCode: 404 };
    }

    if (user.emailVerified) {
      return { data: "Your email is already verified", statusCode: 400 };
    }

    const cooldown = canRequestNewOtp(user.emailOtp);
    if (!cooldown.allowed) {
      return {
        data: `Please wait ${cooldown.retryAfterSec} seconds before requesting a new code`,
        statusCode: 429,
      };
    }

    const otp = generateOtp();
    const otpRecord = buildOtpRecord(otp);
    user.emailOtp = otpRecord;
    await user.save();

    try {
      await sendOtpEmail(user.email, otp);
    } catch (error) {
      // Do not leave a usable code behind when delivery failed.
      const currentUser = await userModel.findById(userId).select("+emailOtp");
      if (currentUser?.emailOtp?.code === otpRecord.code) {
        currentUser.emailOtp = undefined as any;
        await currentUser.save();
      }
      throw error;
    }

    return { data: "Verification code sent to your email", statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message || "Failed to send email code", statusCode: 500 };
  }
};

interface VerifyEmailOtpParams {
  userId: string;
  otp: string;
}

export const verifyEmailOtp = async ({ userId, otp }: VerifyEmailOtpParams) => {
  try {
    const user = await userModel.findById(userId).select("+emailOtp");
    if (!user) {
      return { data: "User not found", statusCode: 404 };
    }

    const result = checkOtp(user.emailOtp, otp);
    if (!result.valid) {
      if (user.emailOtp && result.reason === "wrong") {
        user.emailOtp.attempts += 1;
        await user.save();
      }
      const messages: Record<string, string> = {
        "not-requested": "No code was requested. Please request a new code.",
        expired: "The code has expired. Please request a new code.",
        "too-many-attempts": "Too many failed attempts. Please request a new code.",
        wrong: "Invalid verification code.",
      };
      return { data: messages[result.reason], statusCode: 400 };
    }

    user.emailVerified = true;
    user.emailOtp = undefined as any;
    await user.save();

    const token = generateToken({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isAdmin: user.isAdmin,
      provider: user.provider,
      emailVerified: true,
      phoneVerified: user.phoneVerified,
    });

    return {
      data: { user: buildUserResponse(user), token },
      statusCode: 200,
    };
  } catch (err: any) {
    return { data: err?.message || "Failed to verify email code", statusCode: 500 };
  }
};

/* --- PHONE VERIFICATION --- */

interface SendPhoneOtpParams {
  userId: string;
  phone: string;
}

export const sendPhoneOtp = async ({ userId, phone }: SendPhoneOtpParams) => {
  try {
    if (!phone) {
      return { data: "Phone number is required", statusCode: 400 };
    }

    const normalizedPhone = normalizeEgyptianPhone(phone);

    const user = await userModel.findById(userId).select("+phoneOtp");
    if (!user) {
      return { data: "User not found", statusCode: 404 };
    }

    if (user.phoneVerified && user.phone === normalizedPhone) {
      return { data: "This phone number is already verified", statusCode: 400 };
    }

    const cooldown = canRequestNewOtp(user.phoneOtp);
    if (!cooldown.allowed) {
      return {
        data: `Please wait ${cooldown.retryAfterSec} seconds before requesting a new code`,
        statusCode: 429,
      };
    }

    const otp = generateOtp();
    user.phoneOtp = buildOtpRecord(otp);
    user.phone = normalizedPhone;
    await user.save();

    await sendOtpSms(normalizedPhone, otp);

    return { data: "Verification code sent to your phone", statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message || "Failed to send phone code", statusCode: 500 };
  }
};

interface VerifyPhoneOtpParams {
  userId: string;
  otp: string;
}

export const verifyPhoneOtp = async ({ userId, otp }: VerifyPhoneOtpParams) => {
  try {
    const user = await userModel.findById(userId).select("+phoneOtp");
    if (!user) {
      return { data: "User not found", statusCode: 404 };
    }

    const result = checkOtp(user.phoneOtp, otp);
    if (!result.valid) {
      if (user.phoneOtp && result.reason === "wrong") {
        user.phoneOtp.attempts += 1;
        await user.save();
      }
      const messages: Record<string, string> = {
        "not-requested": "No code was requested. Please request a new code.",
        expired: "The code has expired. Please request a new code.",
        "too-many-attempts": "Too many failed attempts. Please request a new code.",
        wrong: "Invalid verification code.",
      };
      return { data: messages[result.reason], statusCode: 400 };
    }

    user.phoneVerified = true;
    user.phoneOtp = undefined as any;
    await user.save();

    const token = generateToken({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isAdmin: user.isAdmin,
      provider: user.provider,
      emailVerified: user.emailVerified,
      phoneVerified: true,
    });

    return {
      data: { user: buildUserResponse(user), token },
      statusCode: 200,
    };
  } catch (err: any) {
    return { data: err?.message || "Failed to verify phone code", statusCode: 500 };
  }
};

/* --- SOCIAL LOGIN (GOOGLE) --- */

interface SocialLoginParams {
  idToken: string;
}

export const googleLogin = async ({ idToken }: SocialLoginParams) => {
  try {
    let profile;
    try {
      profile = await verifyGoogleIdToken(idToken);
    } catch (err: any) {
      return { data: err?.message || "Invalid Google token", statusCode: 401 };
    }

    let user = await userModel.findOne({ providerId: profile.providerId });

    if (!user) {
      const userWithEmail = await userModel.findOne({ email: profile.email });

      if (userWithEmail) {
        userWithEmail.providerId = profile.providerId;
        userWithEmail.provider = UserProvider.GOOGLE;
        userWithEmail.emailVerified = profile.emailVerified || userWithEmail.emailVerified;
        if (!userWithEmail.profileImage && profile.profileImage) {
          userWithEmail.profileImage = profile.profileImage;
        }
        user = await userWithEmail.save();
      } else {
        user = await userModel.create({
          firstName: profile.firstName,
          lastName: profile.lastName,
          email: profile.email,
          password: "",
          profileImage: profile.profileImage,
          provider: UserProvider.GOOGLE,
          providerId: profile.providerId,
          emailVerified: profile.emailVerified,
          phoneVerified: false,
        });
      }
    }

    const token = generateToken({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isAdmin: user.isAdmin,
      provider: user.provider,
      emailVerified: user.emailVerified,
      phoneVerified: user.phoneVerified,
    });

    return {
      data: { user: buildUserResponse(user), token },
      statusCode: 200,
    };
  } catch (err: any) {
    return { data: err?.message || "Google sign-in failed", statusCode: 500 };
  }
};

interface GetUserProfileParams {
  userId: string;
}
export const getUserProfile = async ({ userId }: GetUserProfileParams) => {
  try {
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return { data: "User not found", statusCode: 404 };
    }
    return {
      data: buildUserResponse(user),
      statusCode: 200,
    };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface UpdateUserProfileParams {
  userId: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  profileImage?: string;
}
export const updateUserProfile = async ({
  userId,
  firstName,
  lastName,
  phone,
  profileImage,
}: UpdateUserProfileParams) => {
  try {
    const updateData: Record<string, any> = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (phone !== undefined) updateData.phone = normalizeEgyptianPhone(phone);
    if (profileImage !== undefined) updateData.profileImage = profileImage;

    const user = await userModel
      .findByIdAndUpdate(userId, updateData, { new: true })
      .select("-password");
    if (!user) {
      return { data: "User not found", statusCode: 404 };
    }
    return {
      data: buildUserResponse(user),
      statusCode: 200,
    };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface GetUserOrdersParams {
  userId: string;
}
export const getUserOrders = async ({ userId }: GetUserOrdersParams) => {
  try {
    const orders = await orderModel.find({ userId }).sort();
    return { data: { orders: await attachOrderThumbnails(orders) }, statusCode: 200 };
  } catch (err) {
    return { data: err, statusCode: 400 };
  }
};

interface AddUserAddressParams {
  userId: string;
  address: IAddress;
}
export const addUserAddress = async ({
  userId,
  address,
}: AddUserAddressParams) => {
  try {
    const user = await userModel.findById(userId);
    if (!user) return { data: "User not found", statusCode: 404 };

    if (address.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }

    if (user.addresses.length === 0) {
      address.isDefault = true;
    }

    user.addresses.push(address);
    await user.save();
    return { data: user.addresses, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface UpdateUserAddressParams {
  userId: string;
  addressIndex: number;
  address: IAddress;
}
export const updateUserAddress = async ({
  userId,
  addressIndex,
  address,
}: UpdateUserAddressParams) => {
  try {
    const user = await userModel.findById(userId);
    if (!user) return { data: "User not found", statusCode: 404 };
    if (addressIndex < 0 || addressIndex >= user.addresses.length) {
      return { data: "Address not found", statusCode: 404 };
    }

    if (address.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }

    user.addresses[addressIndex] = address;
    await user.save();
    return { data: user.addresses, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface SetDefaultAddressParams {
  userId: string;
  addressIndex: number;
}
export const setDefaultAddress = async ({
  userId,
  addressIndex,
}: SetDefaultAddressParams) => {
  try {
    const user = await userModel.findById(userId);
    if (!user) return { data: "User not found", statusCode: 404 };
    if (addressIndex < 0 || addressIndex >= user.addresses.length) {
      return { data: "Address not found", statusCode: 404 };
    }

    user.addresses.forEach((a) => (a.isDefault = false));
    user.addresses[addressIndex].isDefault = true;
    await user.save();
    return { data: user.addresses, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface DeleteUserAddressParams {
  userId: string;
  addressIndex: number;
}
export const deleteUserAddress = async ({
  userId,
  addressIndex,
}: DeleteUserAddressParams) => {
  try {
    const user = await userModel.findById(userId);
    if (!user) return { data: "User not found", statusCode: 404 };
    if (addressIndex < 0 || addressIndex >= user.addresses.length) {
      return { data: "Address not found", statusCode: 404 };
    }

    const wasDefault = user.addresses[addressIndex].isDefault;
    user.addresses.splice(addressIndex, 1);

    if (wasDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    await user.save();
    return { data: user.addresses, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface GetUserAddressesListParams {
  userId: string;
}
export const getUserAddressesList = async ({
  userId,
}: GetUserAddressesListParams) => {
  try {
    const user = await userModel.findById(userId);
    const addresses = user?.addresses;
    return { data: addresses, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface UpdateUserStatusPramsType {
  userId: string;
  newStatus: "active" | "blocked";
}
export const updateUserStatus = async ({
  userId,
  newStatus,
}: UpdateUserStatusPramsType) => {
  try {
    const user = await userModel.findByIdAndUpdate(
      userId,
      { status: newStatus },
      { new: true }
    );
    return { data: user, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

interface DeleteUserStatusPramsType {
  userId: string;
}
export const deleteUserStatus = async ({
  userId,
}: DeleteUserStatusPramsType) => {
  try {
    const user = await userModel.findByIdAndDelete(userId);
    return { data: user, statusCode: 200 };
  } catch (err: any) {
    return { data: err?.message, statusCode: 400 };
  }
};

export interface GenerateTokenParams {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isAdmin: boolean;
  provider: UserProvider;
  emailVerified: boolean;
  phoneVerified: boolean;
}
const generateToken = (payload: GenerateTokenParams) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: "24h",
  });
  return token;
};
