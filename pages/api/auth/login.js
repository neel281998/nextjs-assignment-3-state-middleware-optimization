import { createAuthCookie, signToken } from "../../../lib/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email, password, name } = req.body || {};
  const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  const trimmedPassword = typeof password === "string" ? password : "";

  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  if (trimmedPassword.length < 4) {
    return res.status(400).json({ error: "Password must be at least 4 characters." });
  }

  const derivedName =
    typeof name === "string" && name.trim().length > 0
      ? name.trim()
      : trimmedEmail === "alex@nextjs-demo.dev"
        ? "Alex Morgan"
        : trimmedEmail.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const user = {
    name: derivedName,
    email: trimmedEmail,
    role: "member",
  };

  const token = await signToken(user);
  res.setHeader("Set-Cookie", createAuthCookie(token));
  return res.status(200).json({ user });
}
