import crypto from "crypto";

const secretKeys = crypto.randomBytes(32).toString("hex");

console.log(secretKeys);