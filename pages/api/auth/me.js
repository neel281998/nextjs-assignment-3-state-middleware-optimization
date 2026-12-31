import { AUTH_COOKIE, verifyToken } from "../../../lib/auth";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = req.cookies?.[AUTH_COOKIE];
  const payload = await verifyToken(token);

  if (!payload) {
    return res.status(200).json({ user: null });
  }

  return res.status(200).json({
    user: {
      name: payload.name,
      email: payload.email,
      role: payload.role || "member",
    },
  });
}
