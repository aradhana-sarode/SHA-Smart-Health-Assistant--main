import Chat from "../models/Chat.js";
import { generateAI } from "../utils/aiClient.js";

export async function sendMessage(req, res) {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message required" });
    }

    const userMsg = await Chat.create({
      role: "user",
      message,
    });

    const prompt = `
You are "SakhiCare Health & Medicine Assistant", a caring, professional, and structured community healthcare advisor.
The user asked: "${message}"

Respond strictly in this clean, structured, point-to-point format with emoji section headers:

📋 1. Sambhavit Kaaran (Possible Cause)
• [1-2 short lines explaining what might be happening]

💊 2. Sahi Medicine / OTC Salah (Recommended Relief)
• Dawai: [Mention standard safe OTC options like Paracetamol 500mg, Digene/Gelusil, ORS, Cetirizine etc.]
• Lene ka Tarika: [Khana khane ke baad, pack par likhi dose ya pharmacist ke nirdesh anusaar]

🌿 3. Gharelu Nuskhe & Aaram (Home Remedies & Care)
• [Gharelu nuskha 1 - e.g. Tulsi-adrak chai / Gunguna paani / Namak ke garare]
• [Hydration & rest advice]

⚠️ 4. Savdhaani & Doctor Visit (Precautions & When to see Doctor)
• [Who should not take it without doctor: e.g. pregnant women, kids, liver/kidney patients]
• [Kab turant hospital/PHC jana hai: e.g. agar lakshan 2 din se zyada rahein ya tez bukhar ho]

Use simple, respectful Hindi/Hinglish (or English if the user asked in English).
Do NOT prescribe dangerous Schedule-H antibiotics, steroids, or sleeping drugs.
`;

    const reply = await generateAI(prompt);

    const aiMsg = await Chat.create({
      role: "assistant",
      message: reply.trim(),
    });

    res.json({
      user: userMsg,
      assistant: aiMsg,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

export async function getChatHistory(req, res) {
  const messages = await Chat.find().sort({ createdAt: 1 });
  res.json(messages);
}
