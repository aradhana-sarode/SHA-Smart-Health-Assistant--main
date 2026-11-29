import VaultRecord from "../models/VaultRecord.js";
import { encryptData, decryptData } from "../utils/crypto.js";

// Add new encrypted health record to vault
export async function addVaultRecord(req, res) {
  try {
    const { title, category, content, recordDate } = req.body;

    if (!title || !content) {
      return res.status(400).json({ ok: false, error: "Title and content are required" });
    }

    // Encrypt content with AES-256 before saving to DB
    const encryptedContent = encryptData(content);

    const record = await VaultRecord.create({
      userId: req.user.id,
      title,
      category: category || "General Note",
      encryptedContent,
      recordDate: recordDate || new Date(),
    });

    res.status(201).json({
      ok: true,
      message: "Record securely encrypted and saved in Personal Vault",
      record: {
        _id: record._id,
        title: record.title,
        category: record.category,
        content, // plain text returned to the author
        recordDate: record.recordDate,
        createdAt: record.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Get all vault records for the logged-in user (decrypted on the fly)
export async function getVaultRecords(req, res) {
  try {
    const records = await VaultRecord.find({ userId: req.user.id }).sort({ recordDate: -1 });

    const decryptedRecords = records.map((rec) => ({
      _id: rec._id,
      title: rec.title,
      category: rec.category,
      content: decryptData(rec.encryptedContent),
      recordDate: rec.recordDate,
      createdAt: rec.createdAt,
    }));

    res.json({
      ok: true,
      records: decryptedRecords,
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Delete a vault record
export async function deleteVaultRecord(req, res) {
  try {
    const { id } = req.params;
    const deleted = await VaultRecord.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!deleted) {
      return res.status(404).json({ ok: false, error: "Record not found or unauthorized" });
    }

    res.json({ ok: true, message: "Record deleted from vault" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
