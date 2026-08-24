import { OAuth2Client } from "google-auth-library";

export interface GoogleProfile {
  providerId: string;
  email: string;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
  profileImage: string;
}

const getGoogleClient = (): OAuth2Client => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    throw new Error("GOOGLE_CLIENT_ID environment variable is missing");
  }
  return new OAuth2Client(clientId);
};

export const verifyGoogleIdToken = async (
  idToken: string
): Promise<GoogleProfile> => {
  const ticket = await getGoogleClient().verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  if (!payload?.sub || !payload?.email) {
    throw new Error("Invalid Google token payload");
  }

  return {
    providerId: payload.sub,
    email: payload.email,
    emailVerified: Boolean(payload.email_verified),
    firstName: payload.given_name || payload.name?.split(" ")[0] || "",
    lastName: payload.family_name || payload.name?.split(" ").slice(1).join(" ") || "",
    profileImage: payload.picture || "",
  };
};