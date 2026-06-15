import config from "../config/config.js";
import jwt from "jsonwebtoken";

export const tokenAuthentication = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("AUTH HEADER 👉", authHeader);


  if (!authHeader) {
    return res.status(400).json({ message: "unauthorized: Missing token!" })
  }

  const [bearer, token] = authHeader.split(" ");

  if (bearer !== "Bearer" || !token) {
    return res.status(400).json({ message: "Unauthorized: Invalid token format" });
  }

  jwt.verify(token, config.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      return res.status(400).json({ message: "Forbiden: Invalid token" })
    }
    req.user = user;
    next();
  })
}

export function verifyToken(token) {
  return jwt.verify(token, config.ACCESS_TOKEN_SECRET);
}
