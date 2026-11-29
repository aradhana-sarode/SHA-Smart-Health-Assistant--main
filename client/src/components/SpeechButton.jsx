import React, { useState } from "react";

/**
 * Text-to-speech speaker button for low-literacy or multilingual audio assistance
 */
export default function SpeechButton({ text, language = "Hindi" }) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = () => {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in your browser.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    // Approximate language code
    if (language.toLowerCase().includes("hindi")) {
      utterance.lang = "hi-IN";
    } else if (language.toLowerCase().includes("bengali")) {
      utterance.lang = "bn-IN";
    } else {
      utterance.lang = "en-IN";
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
        speaking
          ? "bg-rose-100 text-rose-700 animate-pulse border border-rose-300"
          : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
      }`}
      title="Listen to this explanation (Suniyen)"
    >
      <span>{speaking ? "⏹️ Stop" : "🔊 Suno (Audio)"}</span>
    </button>
  );
}
