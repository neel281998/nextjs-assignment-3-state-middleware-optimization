import { AUTH_COOKIE, createAuthCookie, signToken, verifyToken } from "../../../lib/auth";

export default async function handler(req, res) {
  if (req.method !== "PUT") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = req.cookies?.[AUTH_COOKIE];
  const payload = await verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: "Authentication required" });
  }

  const { name, email } = req.body || {};
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!trimmedName || trimmedName.length < 2) {
    return res.status(400).json({ error: "Name must be at least 2 characters." });
  }

  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  const updatedUser = {
    name: trimmedName,
    email: trimmedEmail,
    role: payload.role || "member",
  };

  const nextToken = await signToken(updatedUser);
  res.setHeader("Set-Cookie", createAuthCookie(nextToken));
  return res.status(200).json({ user: updatedUser });
}
