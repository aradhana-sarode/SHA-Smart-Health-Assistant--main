import { z } from "zod";
import { generateAI } from "../utils/aiClient.js";
import Symptom from "../models/Symptom.js";

const symptomSchema = z.object({
  symptoms: z.string(),
  severity: z.number().default(1),
  duration: z.string().default("1 day"),
  language: z.string().default("English"), // e.g. "Hindi", "English", "Hinglish", "Bengali"
});

const explainSchema = z.object({
  topic: z.string().optional(),
  category: z.enum(["health", "livelihood", "report"]).default("health"),
  language: z.string().default("Hindi"),
  imageBase64: z.string().optional(),
  mimeType: z.string().optional(),
});

export async function symptomCheck(req, res) {
  try {
    const { symptoms, severity, duration, language } = symptomSchema.parse(req.body);

    const prompt = `
You are "SakhiCare", a compassionate and culturally sensitive healthcare awareness assistant for community members and women.
Target Language: ${language}

CRITICAL MEDICAL SAFETY RULES:
- STRICTLY DO NOT give definitive clinical diagnoses.
- STRICTLY DO NOT prescribe prescription drugs, antibiotics, or exact dosages.
- Always include a reassuring, clear medical disclaimer.
- If symptoms indicate a high-risk medical emergency (chest pain, heavy bleeding, breathing distress, sudden weakness), immediately instruct them to visit the nearest Primary Health Centre (PHC) / Hospital.

Patient Information:
- Symptoms: ${symptoms}
- Severity: ${severity}/5
- Duration: ${duration}

Respond strictly in valid JSON format:
{
  "causes": "Simple explanation of possible non-critical causes in ${language}",
  "advice": "Safe home care, hygiene, and monitoring advice in ${language}",
  "whenToSeeDoctor": "Clear signs when they must visit a doctor/hospital in ${language}",
  "disclaimer": "This information is for awareness only and not a substitute for professional medical advice from a doctor."
}
`;

    const aiText = await generateAI(prompt);

    let parsed;
    try {
      const cleanJson = aiText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsed = JSON.parse(cleanJson);
    } catch {
      parsed = {
        causes: aiText,
        advice: "Please rest and drink plenty of water.",
        whenToSeeDoctor: "If pain or symptoms persist for more than 48 hours, consult a healthcare provider.",
        disclaimer: "SakhiCare provides general guidance only and cannot replace a doctor's examination.",
      };
    }

    const saved = await Symptom.create({
      symptoms,
      severity,
      duration,
      causes: parsed.causes,
      advice: `${parsed.advice}\n\n⚠️ Doctor Visit: ${parsed.whenToSeeDoctor || ""}`,
    });

    res.json({
      ...saved.toObject(),
      whenToSeeDoctor: parsed.whenToSeeDoctor,
      disclaimer: parsed.disclaimer,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

/**
 * Multilingual Explainer for Health Reports & Livelihood Schemes
 */
export async function explainTopic(req, res) {
  try {
    const { topic, category, language, imageBase64, mimeType } = explainSchema.parse(req.body);

    if (!topic && !imageBase64) {
      return res.status(400).json({ ok: false, error: "Please provide either report text or an image." });
    }

    let prompt = "";
    if (category === "report") {
      prompt = `
You are "SakhiCare Doctor Report Explainer". A patient has shared their lab test report or doctor prescription.
Report text / context: "${topic || "Please inspect the attached medical report image."}"
Target Language: ${language}

CRITICAL RULES:
- Explain in simple, reassuring ${language} without medical jargon.
- Highlight:
  1. What this test was for (e.g., CBC, Thyroid, Sugar, Lipid profile, Ultrasound).
  2. Normal vs. Notable values (clearly explain what values are high/low and what that means).
  3. Safe dietary or lifestyle tips to support recovery.
  4. 2-3 specific questions they should ask their doctor during their next visit.
- Strict Medical Safety: Add warning that this is an awareness summary, NOT a prescription or clinical diagnosis.

Use clear formatting with headings and bullet points.
`;
    } else if (category === "health") {
      prompt = `
You are "SakhiCare Explainer". A user wants to understand a medical term or lab report finding in simple terms.
Topic / Report details: "${topic}"
Target Language: ${language}

Instructions:
1. Explain in very simple, easy-to-understand ${language} (avoid complex medical jargon).
2. Explain what it means for general health.
3. Suggest 2-3 safe questions they can ask their doctor.
4. Add mandatory safety disclaimer: "SakhiCare is for awareness only. Please show your official lab report to your doctor."

Format your output in clean bullet points with a warm, encouraging tone.
`;
    } else {
      prompt = `
You are "SakhiCare Livelihood Assistant". A woman or community worker wants to know about women's welfare, maternal benefits, or livelihood schemes in India.
Topic / Query: "${topic}"
Target Language: ${language}

Instructions:
1. Explain the relevant government or community support scheme (e.g. PMMVY, Janani Suraksha Yojana, Ayushman Bharat, NRLM / Self Help Groups, PMKVY) in simple ${language}.
2. Who is eligible?
3. What benefits or financial assistance are provided?
4. Where to apply (e.g., Anganwadi centre, Panchayat, CSC, or official portal)?

Format your output in clean, readable bullet points.
`;
    }

    const explanation = await generateAI(prompt, imageBase64, mimeType);

    res.json({
      ok: true,
      category,
      language,
      explanation,
      title: topic ? topic.slice(0, 40) : "Doctor Lab Report Analysis",
      disclaimer: "SakhiCare guidance is for educational and awareness purposes only.",
    });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
}

export async function getSymptomHistory(req, res) {
  const history = await Symptom.find().sort({ createdAt: -1 });
  res.json(history);
}
