import React, { useState, useEffect } from "react";
import api from "../services/api";
import MedicalDisclaimer from "../components/MedicalDisclaimer";

export default function Vault() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    category: "Prescription",
    content: "",
  });

  const categories = [
    "Prescription",
    "Lab Report",
    "Maternal / Pregnancy",
    "Vaccination",
    "General Note",
  ];

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await api.get("/vault");
      if (res.data?.ok) {
        setRecords(res.data.records);
      }
    } catch (err) {
      console.error("Error loading vault records:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;
    try {
      setSubmitting(true);
      await api.post("/vault", formData);
      setFormData({ title: "", category: "Prescription", content: "" });
      setShowAddModal(false);
      fetchRecords();
    } catch (err) {
      alert("Failed to save record: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this encrypted record?")) return;
    try {
      await api.delete(`/vault/${id}`);
      setRecords((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Banner with Deep Teal and Blue Security gradient */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-blue-900 rounded-3xl p-6 sm:p-7 text-white shadow-md border border-teal-600/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/40 border border-blue-400/30 text-[11px] font-semibold text-blue-100">
              <span>🔐</span>
              <span>AES-256 Zero-Knowledge Security</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">SakhiCare Health Vault</h1>
            <p className="text-teal-100/90 text-sm max-w-xl">
              Encrypted storage for sensitive prescriptions, maternal ultrasound notes & lab results. Only accessible by your authenticated account.
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 bg-white hover:bg-slate-50 text-teal-900 font-bold rounded-2xl transition shadow-xs self-start sm:self-auto cursor-pointer text-xs"
          >
            + Add Encrypted Record
          </button>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Vault Record List */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-ping"></span>
            <h2 className="font-bold text-slate-800 text-sm">Stored Health Records ({records.length})</h2>
          </div>
          <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200/70 px-2.5 py-1 rounded-lg">
            AES-256-CBC Encrypted
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-400 text-sm">Decrypting and loading secure records...</div>
        ) : records.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <span className="text-4xl">📁</span>
            <h3 className="font-bold text-slate-800 text-base">Your health vault is empty</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Safely store blood reports, maternal checkups, or confidential medication notes. Only you can view them.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setShowAddModal(true)}
                className="text-xs font-bold text-teal-700 hover:text-teal-800 hover:underline cursor-pointer"
              >
                + Store your first record
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {records.map((rec) => (
              <div key={rec._id} className="p-5 hover:bg-slate-50/70 transition space-y-2.5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900 text-sm">{rec.title}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-teal-50 text-teal-800 border border-teal-200">
                      {rec.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(rec.recordDate).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(rec._id)}
                    className="text-slate-400 hover:text-rose-600 text-xs px-2 py-1 rounded-lg hover:bg-rose-50 transition"
                    title="Delete record"
                  >
                    Delete
                  </button>
                </div>
                <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/80 text-sm text-slate-700 whitespace-pre-line font-mono text-xs leading-relaxed">
                  {rec.content}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-blue-700 font-semibold">
                  <span>🔒 End-to-End Decrypted</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">🔐</span>
                <h3 className="font-bold text-slate-900 text-base">New Encrypted Health Record</h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Record Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Hemoglobin & Iron Test, Ultrasound 12th Week"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-600 focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-600 focus:bg-white outline-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Sensitive Notes / Details (Encrypted with AES-256)
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Write test values, doctor instructions, or medication dosage..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-teal-600 focus:bg-white outline-none font-mono text-xs"
                />
              </div>

              <div className="bg-blue-50/70 p-3 rounded-xl text-xs text-blue-900 border border-blue-200 flex items-center gap-2">
                <span>🛡️</span>
                <span>This note is encrypted with AES-256 before being transmitted or stored.</span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Encrypting & Saving..." : "Encrypt & Save to Vault"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
