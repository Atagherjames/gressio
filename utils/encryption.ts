import { Buffer } from "@craftzdog/react-native-buffer";
import crypto from "react-native-quick-crypto";

const CARD_ENCRYPTION_KEY_HEX = (process.env.EXPO_PUBLIC_CARD_ENCRYPT_KEY || "").trim();
const PAYLOAD_ENCRYPTION_KEY_HEX = (process.env.EXPO_PUBLIC_PAYLOAD_ENCRYPTION_KEY || "").trim();

export function encryptCardData(paymentData: object): string {
    if (!CARD_ENCRYPTION_KEY_HEX) {
        throw new Error("No card encryption key found");
    }

    const key = Buffer.from(CARD_ENCRYPTION_KEY_HEX, "utf8");
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(
        "aes-256-gcm",
        key,
        iv
    );

    const encrypted = Buffer.concat([
        cipher.update(JSON.stringify(paymentData), "utf8"),
        cipher.final()
    ]);

    const authTag = cipher.getAuthTag();

    // Return in the exact format: iv:ciphertext:authTag
    return `${iv.toString("hex")}:${encrypted.toString("hex")}:${authTag.toString("hex")}`;
}

function getPayloadKey(): Buffer {
    if (!PAYLOAD_ENCRYPTION_KEY_HEX) {
        throw new Error("EXPO_PUBLIC_PAYLOAD_ENCRYPTION_KEY environment variable is missing");
    }
    if (/^[0-9a-fA-F]{64}$/.test(PAYLOAD_ENCRYPTION_KEY_HEX)) {
        return Buffer.from(PAYLOAD_ENCRYPTION_KEY_HEX, "hex");
    }
    const hasher = crypto.createHash("sha256");
    hasher.update(PAYLOAD_ENCRYPTION_KEY_HEX, "utf8");
    const hash = hasher.digest();
    return Buffer.from(hash as any);
}

/**
 * Encrypts sensitive payloads into format: v1:iv:ciphertext:authTag
 * Compatible with GRESSIO-BACKEND CryptoService
 */
export function encryptPayload(data: any): string {
    const key = getPayloadKey();
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);

    const jsonStr = typeof data === "string" ? data : JSON.stringify(data);
    const encrypted = Buffer.concat([
        cipher.update(jsonStr, "utf8"),
        cipher.final(),
    ]);

    const authTag = cipher.getAuthTag();

    return `v1:${iv.toString("hex")}:${encrypted.toString("hex")}:${authTag.toString("hex")}`;
}

/**
 * Decrypts payloads from format: [v1:]iv:ciphertext:authTag
 * Compatible with GRESSIO-BACKEND CryptoService
 */
export function decryptPayload(encryptedStr: string): any {
    if (!encryptedStr || typeof encryptedStr !== "string") {
        throw new Error("Invalid payload string provided");
    }

    const parts = encryptedStr.split(":");
    let ivHex: string;
    let ciphertextHex: string;
    let authTagHex: string;

    if (parts.length === 4 && parts[0].startsWith("v")) {
        [, ivHex, ciphertextHex, authTagHex] = parts;
    } else if (parts.length === 3) {
        [ivHex, ciphertextHex, authTagHex] = parts;
    } else {
        throw new Error("Payload format invalid. Expected [version:]iv:ciphertext:authTag");
    }

    const key = getPayloadKey();
    const iv = Buffer.from(ivHex, "hex");
    const authTag = Buffer.from(authTagHex, "hex");
    const ciphertext = Buffer.from(ciphertextHex, "hex");

    const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
        decipher.update(ciphertext),
        decipher.final(),
    ]);

    const decryptedStr = decrypted.toString("utf8");
    try {
        return JSON.parse(decryptedStr);
    } catch {
        return decryptedStr;
    }
}
