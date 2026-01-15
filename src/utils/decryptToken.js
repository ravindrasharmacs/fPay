// src/utils/decryptToken.js
import crypto from "crypto";

const ALGORITHM = "aes-256-cbc";
const SECRET_KEY = crypto
  .createHash("sha256")
  .update(process.env.ENC_SECRET || "my-secret-key")
  .digest();
const IV = Buffer.alloc(16, 0);


export function decryptToken(encText) {
  const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, IV);
  let decrypted = decipher.update(encText, "hex", "utf8");
  decrypted += decipher.final("utf8");
  console.log("Decrypted text:", decrypted);
  return JSON.parse(decrypted);
}

// CLI support
if (require.main === module) {
  const encText = process.argv[2];
  if (!encText) {
    console.error("Error: Missing encrypted token argument. Usage: node decryptToken.js <encrypted_token>");
    process.exit(1);
  }
  try {
    const result = decryptToken(encText);
    console.log("Decrypted object:", result);
  } catch (err) {
    console.error("Failed to decrypt token:", err.message);
    process.exit(1);
  }
}
