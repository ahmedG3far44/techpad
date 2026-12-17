import {
  IProduct,
  loginUserParams,
  OnlyTokenParams,
  RegisterUserParams,
  TokenWithAddressParams,
} from "./types";

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const login = async ({ email, password }: loginUserParams) => {
  try {
    const response = await fetch(`${BASE_URL}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      throw new Error("your email or password is wrong!!");
    }
    const data = await response.json();

    if (!data) {
      throw new Error("can't get user data");
    }
    const { user, token } = data;

    return { user, token };
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: RegisterUserParams) => {
  try {
    const response = await fetch(`${BASE_URL}/user/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ firstName, lastName, email, password }),
    });
    if (!response.ok) {
      throw new Error("register user failed!!");
    }
    const data = await response.json();
    const { user, token } = data;

    return { user, token };
  } catch (err) {
    console.error(err);
    throw err;
  }
};
export const logout = async () => {
  window.localStorage.clear();
  return;
};

const authHeaders = (token?: string | null) => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

export const getUserProfile = async ({ token }: { token: string }) => {
  const response = await fetch(`${BASE_URL}/user/profile`, {
    headers: authHeaders(token),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => "Failed to load account status");
    throw new Error(typeof message === "string" ? message : "Failed to load account status");
  }
  return response.json();
};

export const sendEmailOtp = async ({ token }: { token: string }) => {
  const response = await fetch(`${BASE_URL}/user/send-email-otp`, {
    method: "POST",
    headers: authHeaders(token),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => "Failed to send email code");
    throw new Error(typeof message === "string" ? message : "Failed to send email code");
  }
  return response.json();
};

export const verifyEmailOtp = async ({ token, otp }: { token: string; otp: string }) => {
  const response = await fetch(`${BASE_URL}/user/verify-email-otp`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ otp }),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => "Invalid verification code");
    throw new Error(typeof message === "string" ? message : "Invalid verification code");
  }
  return response.json();
};

export const sendPhoneOtp = async ({ token, phone }: { token: string; phone: string }) => {
  const response = await fetch(`${BASE_URL}/user/send-phone-otp`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ phone }),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => "Failed to send phone code");
    throw new Error(typeof message === "string" ? message : "Failed to send phone code");
  }
  return response.json();
};

export const verifyPhoneOtp = async ({ token, otp }: { token: string; otp: string }) => {
  const response = await fetch(`${BASE_URL}/user/verify-phone-otp`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ otp }),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => "Invalid verification code");
    throw new Error(typeof message === "string" ? message : "Invalid verification code");
  }
  return response.json();
};

export const googleLogin = async (idToken: string) => {
  const response = await fetch(`${BASE_URL}/user/google-login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idToken }),
  });
  if (!response.ok) {
    const message = await response.json().catch(() => "Google sign-in failed");
    throw new Error(typeof message === "string" ? message : "Google sign-in failed");
  }
  return response.json();
};

export const getAllProducts = async (): Promise<IProduct[]> => {
  try {
    const response = await fetch(`${BASE_URL}/product`);
    if (!response.ok) {
      throw new Error("can't get a product please check your connection!!");
    }
    const products: IProduct[] = await response.json();
    return products;
  } catch (err) {
    console.error(err);
    throw err;
  }
};


export const searchProducts = async (query: string): Promise<IProduct[]> => {
  try {
    const response = await fetch(`${BASE_URL}/product/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error("Search failed");
    }
    const products: IProduct[] = await response.json();
    return products;
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const getProductsByCategoryName = async (categoryName:string) =>{
  try {
    const response = await fetch(`${BASE_URL}/product/category/${categoryName}`);
    if (!response.ok) {
      throw new Error("can't get a product please check your connection!!");
    }
    const products: IProduct[] = await response.json();
    return products;
  } catch (err) {
    console.error(err);
    return [] as IProduct[];
  }
}

export const getUserCartItem = async ({ token }: OnlyTokenParams) => {
  try {
    if (!token) return;

    const response = await fetch(`${BASE_URL}/cart`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      throw new Error("can't cart of user please check your connection!!");
    }

    const userCart = await response.json();

    return userCart;
  } catch (err) {
    console.error(err);

    return err;
  }
};

export const getAllUserOrders = async ({ token }: OnlyTokenParams) => {
  try {
    const response = await fetch(`${BASE_URL}/user/orders`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      throw new Error("can't get user orders,  please check your connection!!");
    }
    const { orders } = await response.json();
    return orders;
  } catch (err) {
    console.error(err);
    return err;
  }
};

export const createOrder = async ({
  token,
  address,
}: TokenWithAddressParams) => {
  try {
    if (!token) return;

    const response = await fetch(`${BASE_URL}/cart/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ address }),
    });

    if (!response.ok) {
      throw new Error("can't create order, please check your connection!!");
    }

    const order = await response.json();

    return order;
  } catch (err: unknown) {
    console.error(err instanceof Error ? err.message : err);
    return err instanceof Error ? err.message : "Failed to create order";
  }
};


let _storeSettings = {
  currencySymbol: "$" as string,
  exchangeRate: 1 as number,
  currencyCode: "USD" as string,
  shippingPrice: 0 as number,
  taxPercentage: 0 as number,
  supportEmail: "" as string,
  supportPhone: "" as string,
  location: "" as string,
  facebookUrl: "" as string,
  instagramUrl: "" as string,
  tiktokUrl: "" as string,
  aboutContent: "" as string,
  privacyContent: "" as string,
  termsContent: "" as string,
};

export function initPriceFormatter(settings: typeof _storeSettings) {
  _storeSettings = settings;
}

export function getStoreSettings() {
  return { ..._storeSettings };
}

export function formatStorePrice(price: number | string) {
  const num = typeof price === "string" ? parseFloat(price) : price;
  const converted = num * _storeSettings.exchangeRate;
  const symbol = (_storeSettings.currencySymbol || "").trim();
  const separator = /[A-Za-z]/.test(symbol) ? " " : "";
  return `${symbol}${separator}${converted.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function handlePrice(price: number | string) {
  return formatStorePrice(price);
}
