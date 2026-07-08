import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "mizoram-jobboard-default-secret-key-2026"
);

export interface TokenPayload {
  userId: string;
  role: "employer" | "admin";
}

/**
 * Verifies a JWT session cookie (employer_session or admin_session).
 * Returns the decoded payload or null if the token is invalid or expired.
 */
export async function verifyJWT(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as TokenPayload;
  } catch {
    return null;
  }
}
