import { OAuth2Client } from "google-auth-library";
import config from "../config/config.js";

export const googleClient = await new OAuth2Client(
  config.GOOGLE_CLIENT_ID
)