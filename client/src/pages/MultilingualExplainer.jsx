import React, { useState, useEffect } from "react";
import api from "../services/api";
import MedicalDisclaimer from "../components/MedicalDisclaimer";
import SpeechButton from "../components/SpeechButton";

export default function MultilingualExplainer() {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("report"); // Default to Doctor Report
  const [language, setLanguage] = useState("Hindi");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Image / PDF Upload State
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Vault Save State
  const [vaultSaving, setVaultSaving] = useState(false);
  const [vaultSaved, setVaultSaved] = useState(false);

  // Explainer History State
  const [history, setHistory] = useState([]);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sakhicare_explainer_history");
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not load history from storage", e);
    }
  }, []);

  const saveToHistory = (item) => {
    try {
      const updated = [item, ...history.filter(h => h.id !== item.id)].slice(0, 15); // Keep last 15
      setHistory(updated);
      localStorage.setItem("sakhicare_explainer_history", JSON.stringify(updated));
    } catch (e) {
      console.warn("Could not save to history", e);
    }
  };

  const deleteHistoryItem = (id, e) => {
    e.stopPropagation();
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    localStorage.setItem("sakhicare_explainer_history", JSON.stringify(updated));
  };

  const clearAllHistory = () => {
    if (window.confirm("Are you sure you want to clear your explainer history?")) {
      setHistory([]);
      localStorage.removeItem("sakhicare_explainer_history");
    }
  };

  const loadFromHistory = (item) => {
    setCategory(item.category || "report");
    setLanguage(item.language || "Hindi");
    setTopic(item.topic || "");
    setResult({
      explanation: item.explanation,
      language: item.language,
      category: item.category,
      title: item.title,
    });
    setVaultSaved(false);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const languages = [
    { label: "हिन्दी (Hindi)", value: "Hindi" },
    { label: "English", value: "English" },
    { label: "Hinglish (Hindi in English Script)", value: "Hinglish" },
    { label: "বাংলা (Bengali)", value: "Bengali" },
    { label: "मराठी (Marathi)", value: "Marathi" },
    { label: "ગુજરાતી (Gujarati)", value: "Gujarati" },
  ];

  const quickPrompts = {
    report: [
      "CBC Report: Hemoglobin 9.4 g/dL, Platelets 1.1 Lakh, WBC 7500",
      "Thyroid Profile: TSH 7.8 uIU/mL, T3 Normal, T4 Normal",
      "Blood Sugar Fasting: 138 mg/dL, HbA1c: 6.8%",
      "Ultrasound (USG): Single live intrauterine fetus 12 weeks, normal fluid",
    ],
    health: [
      "Blood pressure 140/90 aane par kya savdhani rakhein?",
      "Pregnancy ke pehle 3 mahino me ulti aur thakan ka kya karein?",
      "Dengue me platelets down hone par kya khayein?",
      "Anemia (khoon ki kami) ke lakshan aur aahaar",
    ],
    livelihood: [
      "Pradhan Mantri Matru Vandana Yojana (PMMVY) ke 5000 rupaye kaise milte hain?",
      "Janani Suraksha Yojana (JSY) me hospital delivery par sahayata",
      "Ayushman Bharat card se 5 lakh ka free ilaj kaise lein?",
      "Mahila Self-Help Group (SHG) se asani se loan kaise milta hai?",
    ],
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert("Please select a file smaller than 8MB.");
        return;
      }
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleExplain = async (customTopic) => {
    const textToExplain = customTopic || topic;
    if (!textToExplain && !imagePreview) {
      alert("Please enter report text or upload a doctor's report image/PDF.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);
      setVaultSaved(false);

      const payload = {
        topic: textToExplain,
        category,
        language,
      };

      if (imagePreview) {
        payload.imageBase64 = imagePreview;
        payload.mimeType = selectedImage?.type || "application/pdf";
      }

      const res = await api.post("/ai/explain", payload);

      if (res.data?.ok) {
        setResult(res.data);

        // Save entry into explainer history
        const historyItem = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          topic: textToExplain || selectedImage?.name || "Doctor Report Analysis",
          fileName: selectedImage?.name || null,
          category,
          language,
          explanation: res.data.explanation,
        };
        saveToHistory(historyItem);
      }
    } catch (err) {
      alert("Error generating explanation: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToVault = async () => {
    if (!result) return;
    try {
      setVaultSaving(true);
      const title = topic
        ? topic.slice(0, 40)
        : `Doctor Report (${category.toUpperCase()}) - ${new Date().toLocaleDateString()}`;

      const content = `[Report Details]:\n${topic || "Uploaded Document Analysis"}\n\n[SakhiCare Simplified Explanation]:\n${result.explanation}`;

      await api.post("/vault", {
        title,
        category: category === "report" ? "Lab Report" : "General Note",
        content,
      });

      setVaultSaved(true);
    } catch (err) {
      alert("Failed to save to vault: " + err.message);
    } finally {
      setVaultSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Header with Deep Teal & Calming Blue Gradient */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-indigo-900 rounded-3xl p-6 sm:p-7 text-white shadow-md border border-teal-600/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-600/50 backdrop-blur-xs border border-teal-400/30 text-[11px] font-semibold text-teal-100 tracking-wide">
              <span>🌸</span>
              <span>SakhiCare AI Awareness Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Multilingual Explainer & Report Scanner
            </h1>
            <p className="text-teal-100/90 text-sm max-w-2xl leading-relaxed">
              Understand doctor prescriptions, lab test reports and women welfare schemes in your mother tongue with audio narration and zero-knowledge vault protection.
            </p>
          </div>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Main Card with Crisp White Background */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-7 space-y-5 sm:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Category Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
              1. Choose Topic Category
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setCategory("report")}
                className={`py-2 px-2 text-xs font-bold rounded-xl sm:rounded-2xl border transition-all text-center cursor-pointer ${category === "report"
                    ? "bg-teal-50 border-teal-600 text-teal-900 ring-2 ring-teal-500/20 shadow-xs"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                  }`}
              >
                📄 Doctor Report
              </button>
              <button
                type="button"
                onClick={() => setCategory("health")}
                className={`py-2 px-2 text-xs font-bold rounded-xl sm:rounded-2xl border transition-all text-center cursor-pointer ${category === "health"
                    ? "bg-teal-50 border-teal-600 text-teal-900 ring-2 ring-teal-500/20 shadow-xs"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                  }`}
              >
                🩺 Health Query
              </button>
              <button
                type="button"
                onClick={() => setCategory("livelihood")}
                className={`py-2 px-2 text-xs font-bold rounded-xl sm:rounded-2xl border transition-all text-center cursor-pointer ${category === "livelihood"
                    ? "bg-amber-50 border-amber-600 text-amber-950 ring-2 ring-amber-500/20 shadow-xs"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                  }`}
              >
                💼 Scheme
              </button>
            </div>
          </div>

          {/* Language Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
              2. Select Explanation Language (Bhasha)
            </label>
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50/70 hover:bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-teal-600 focus:border-teal-600 outline-none transition"
              >
                {languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Input Text Box */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
            {category === "report"
              ? "3. Type or Paste Doctor's Report / Test Values"
              : "3. Type Health Term or Scheme Query"}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              placeholder={
                category === "report"
                  ? "e.g., Blood Report: Hemoglobin 9.4, Platelets 1.1 Lakh, WBC 8000..."
                  : category === "health"
                    ? "e.g., Pregnancy me iron tablets lene ke sath kya khana chahiye?"
                    : "e.g., PMMVY yojana me delivery ke samay 5000 rupaye kaise milte hain?"
              }
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleExplain()}
              className="flex-1 px-4 py-3 bg-slate-50/60 hover:bg-slate-50 focus:bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-teal-600 focus:border-teal-600 outline-none transition"
            />
            <button
              onClick={() => handleExplain()}
              disabled={loading || (!topic && !imagePreview)}
              className="px-6 py-3 bg-teal-700 hover:bg-teal-800 active:bg-teal-900 text-white font-bold text-xs rounded-2xl shadow-sm hover:shadow transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[150px]"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  <span>Analyzing...</span>
                </>
              ) : (
                <span>Explain (Samjhaiye) →</span>
              )}
            </button>
          </div>
        </div>

        {/* Image / PDF Document Upload Box */}
        {category === "report" && (
          <div className="border border-dashed border-teal-300/80 rounded-2xl p-4 bg-teal-50/30 hover:bg-teal-50/50 transition">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-100/80 text-teal-800 flex items-center justify-center text-xl">
                  📑
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Upload Doctor's Report (PDF or Photo)
                  </span>
                  <p className="text-[11px] text-slate-500">
                    Supports PDF, PNG, JPG up to 8MB. Gemini AI directly reads lab values & prescriptions.
                  </p>
                </div>
              </div>
              <div>
                <label className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-teal-300 hover:bg-teal-50 text-teal-800 text-xs font-bold rounded-xl shadow-2xs transition">
                  <span>Browse PDF / Photo</span>
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {imagePreview && (
              <div className="mt-3.5 flex items-center gap-3 bg-white p-2.5 rounded-xl border border-teal-200 shadow-2xs">
                {selectedImage?.type === "application/pdf" ? (
                  <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-lg border border-rose-200 flex flex-col items-center justify-center text-xs font-bold">
                    <span className="text-xl">📄</span>
                    <span>PDF</span>
                  </div>
                ) : (
                  <img
                    src={imagePreview}
                    alt="Report Preview"
                    className="w-14 h-14 object-cover rounded-lg border border-slate-200"
                  />
                )}
                <div className="flex-1 text-xs">
                  <p className="font-semibold text-slate-800 truncate max-w-xs">{selectedImage?.name}</p>
                  <p className="text-slate-400">
                    {(selectedImage?.size / 1024).toFixed(1)} KB • {selectedImage?.type?.includes("pdf") ? "PDF Document" : "Image"}
                  </p>
                </div>
                <button
                  onClick={clearImage}
                  className="text-xs text-rose-600 hover:text-rose-700 font-bold px-2.5 py-1 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        )}

        {/* Sample Prompt Chips */}
        <div className="pt-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
            Sample Reports / Questions (Click to test):
          </span>
          <div className="flex flex-wrap gap-2">
            {quickPrompts[category]?.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setTopic(prompt);
                  handleExplain(prompt);
                }}
                className="text-xs px-3.5 py-2 bg-slate-100/80 hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200/70 hover:border-teal-300 rounded-xl transition text-left cursor-pointer font-medium"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result Card with Deep Teal accent & High Readability */}
      {result && (
        <div className="bg-white rounded-3xl border border-teal-300 shadow-md p-6 sm:p-7 space-y-5 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">✨</span>
              <div>
                <h2 className="font-bold text-slate-900 text-base">
                  SakhiCare Explanation ({result.language})
                </h2>
                <span className="text-[11px] text-teal-700 font-medium">Simplified for easy understanding</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Audio Voice Read-Aloud Button */}
              <SpeechButton text={result.explanation} language={result.language} />

              {/* 1-Click Save to Encrypted Vault Button */}
              <button
                onClick={handleSaveToVault}
                disabled={vaultSaving || vaultSaved}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl transition shadow-2xs cursor-pointer ${vaultSaved
                    ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
              >
                <span>{vaultSaved ? "✅ Saved to Vault" : vaultSaving ? "Encrypting..." : "🔐 Save to Vault"}</span>
              </button>
            </div>
          </div>

          <div className="prose max-w-none text-slate-800 text-sm leading-relaxed whitespace-pre-line bg-teal-50/40 p-5 rounded-2xl border border-teal-100 font-sans">
            {result.explanation}
          </div>

          {vaultSaved && (
            <div className="bg-blue-50/80 border border-blue-200 text-blue-900 text-xs px-4 py-3 rounded-2xl flex items-center justify-between shadow-2xs">
              <span className="flex items-center gap-2">
                <span>🛡️</span>
                <span>This analysis has been <strong>encrypted with AES-256</strong> and safely saved in your <strong>Vault</strong>.</span>
              </span>
              <a href="/vault" className="font-bold text-blue-700 hover:underline ml-2">Open Vault →</a>
            </div>
          )}

          <div className="pt-1">
            <MedicalDisclaimer compact />
          </div>
        </div>
      )}

      {/* Explainer History Section */}
      {history.length > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🕒</span>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Pichle Sawal & Reports (History) ({history.length})
              </h3>
            </div>
            <button
              onClick={clearAllHistory}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2 py-1 rounded-lg hover:bg-rose-50 transition cursor-pointer"
            >
              Clear History
            </button>
          </div>

          <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => loadFromHistory(item)}
                className="py-3 px-2.5 hover:bg-teal-50/50 rounded-xl transition cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-800 truncate block max-w-md group-hover:text-teal-800">
                      {item.fileName ? `📄 ${item.fileName}` : item.topic}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {item.language}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    className="px-3 py-1 bg-teal-50 text-teal-800 group-hover:bg-teal-700 group-hover:text-white rounded-lg text-xs font-bold transition shadow-2xs"
                  >
                    View Answer →
                  </button>
                  <button
                    type="button"
                    onClick={(e) => deleteHistoryItem(item.id, e)}
                    className="text-slate-300 hover:text-rose-500 text-xs p-1"
                    title="Delete item"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
