import crypto from "crypto";

// 32-byte key derived from secret or fallback
const algorithm = "aes-256-cbc";
const secret = process.env.VAULT_SECRET || process.env.JWT_SECRET || "default_sakhi_care_secret_key_32b";
const key = crypto.createHash("sha256").update(String(secret)).digest();

/**
 * Encrypts plain text into iv:encryptedHex string
 */
export function encryptData(text) {
  if (!text) return "";
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`;
}

/**
 * Decrypts iv:encryptedHex string back to plain text
 */
export function decryptData(encryptedText) {
  if (!encryptedText) return "";
  try {
    const parts = encryptedText.split(":");
    if (parts.length !== 2) return encryptedText; // Fallback if plain
    const iv = Buffer.from(parts[0], "hex");
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(parts[1], "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch (err) {
    console.error("Decryption failed:", err.message);
    return "[Encrypted Data]";
  }
}
