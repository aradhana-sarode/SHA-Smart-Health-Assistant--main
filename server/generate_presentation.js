import pptxgen from "pptxgenjs";

const pptx = new pptxgen();
pptx.layout = "LAYOUT_16x9";
pptx.author = "SakhiCare Team";
pptx.company = "Pune Hacks - PW Institute of Innovation";
pptx.title = "SakhiCare Presentation";

// Common styles & brand colors
const BG_COLOR = "F5F5F3"; // Paper-like light texture tone from the template
const PRIMARY_TEAL = "0F766E";
const DARK_SLATE = "1E293B";
const MUTED_GRAY = "64748B";
const ACCENT_CORAL = "E11D48";
const BLUE_SECURITY = "2563EB";

// Slide 1: Title
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Pune Hacks by Nerds Room  |  PW Institute of Innovation", {
    x: 0.8,
    y: 0.5,
    w: 11.5,
    h: 0.5,
    fontSize: 14,
    bold: true,
    color: MUTED_GRAY,
  });

  slide.addText("SakhiCare", {
    x: 0.8,
    y: 2.2,
    w: 11.5,
    h: 1.2,
    fontSize: 54,
    bold: true,
    color: PRIMARY_TEAL,
  });

  slide.addText("Multilingual Health & Livelihood Explainers with Encrypted Personal Health Vault", {
    x: 0.8,
    y: 3.4,
    w: 11.5,
    h: 0.6,
    fontSize: 18,
    color: DARK_SLATE,
  });

  slide.addText("Team Name: Sakhi Innovators\nTeam Members: Health & AI Hackers", {
    x: 0.8,
    y: 5.0,
    w: 8.0,
    h: 1.0,
    fontSize: 16,
    bold: true,
    color: DARK_SLATE,
  });
}

// Slide 2: Problem Statement
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Problem Statement", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const textPoints = [
    { text: "1. Healthcare Jargon & Literacy Gap:", options: { bold: true, fontSize: 18, color: DARK_SLATE } },
    { text: " • Over 65% of rural and semi-urban patients cannot decipher clinical lab values (CBC, Platelets, TSH) and prescription terms.\n • Government maternal & livelihood schemes (PMMVY, JSY) go under-utilized due to complex English application portals.\n", options: { fontSize: 15, color: MUTED_GRAY } },
    { text: "2. Sensitive Health Privacy & Stigma:", options: { bold: true, fontSize: 18, color: DARK_SLATE } },
    { text: " • Women hesitate to share maternal, reproductive, and diagnostic records because of privacy leaks and public scrutiny.\n • Existing health apps store data in unencrypted, vulnerable plain-text formats.\n", options: { fontSize: 15, color: MUTED_GRAY } },
    { text: "3. Unregulated AI Hallucination:", options: { bold: true, fontSize: 18, color: DARK_SLATE } },
    { text: " • Standard chatbots lack clinical guardrails, disclaimers, or safe triage, posing serious medical risks.", options: { fontSize: 15, color: MUTED_GRAY } }
  ];

  slide.addText(textPoints, { x: 0.8, y: 1.6, w: 11.5, h: 4.8 });
}

// Slide 3: Your Solution
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Your Solution: SakhiCare", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const textPoints = [
    { text: "An AI-powered, privacy-first community health companion designed for every citizen:", options: { bold: true, fontSize: 18, color: DARK_SLATE } },
    { text: "\n• Multimodal Report Scanner:\n  Directly uploads PDF lab reports & camera slips (up to 25MB) and converts them into clear language.\n\n• Regional Multilingual Explanation & Audio:\n  Simplifies test results into Hindi, Marathi, Bengali, or Hinglish, with native Web Speech voice read-aloud for non-readers.\n\n• Zero-Knowledge Encrypted Health Vault:\n  Secures sensitive ultrasound, maternal, and prescription logs using AES-256-CBC encryption.\n\n• Responsible Medical AI:\n  Point-to-point structured OTC relief (Paracetamol, ORS, Antacids), home remedies, and strict PHC emergency triage.", options: { fontSize: 15, color: DARK_SLATE } }
  ];

  slide.addText(textPoints, { x: 0.8, y: 1.6, w: 11.5, h: 4.8 });
}

// Slide 4: Key Features
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Key Features", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const features = [
    "📄 Multi-Modal Document Scanner (PDF + Image + Text)\nScans official medical lab reports (CBC, Sugar, Thyroid, USG) in 2 seconds.",
    "🗣️ Multilingual Audio Explainer (Suno Audio)\nExplains in local dialects with 1-click text-to-speech for low-literacy women.",
    "🔐 AES-256 Personal Health Vault (1-Click Save)\n1-Click transfer from Explainer to an encrypted, tamper-proof health locker.",
    "💬 Structured AI Health & Medication Assistant\nClean 4-point response: Causes 📋, OTC Relief 💊, Home Remedies 🌿, & Caution ⚠️.",
    "📊 Daily Wellness Dashboard & Symptom Checker\nTracks hydration, sleep curves (Recharts), and evaluates symptom urgency."
  ];

  let yPos = 1.6;
  features.forEach((feat, index) => {
    slide.addText(`${index + 1}. ${feat}`, {
      x: 0.8,
      y: yPos,
      w: 11.5,
      h: 0.8,
      fontSize: 15,
      color: DARK_SLATE,
      bold: false,
    });
    yPos += 0.95;
  });
}

// Slide 5: Demo / Product
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Demo / Product Workflow", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const flow = [
    { text: "1. Ingestion: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "User uploads PDF / Photo of prescription or types lab values on /explainer.\n\n", options: { color: DARK_SLATE } },
    { text: "2. AI Processing: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "Gemini Vision & Language model analyzes values, compares reference ranges in < 3s.\n\n", options: { color: DARK_SLATE } },
    { text: "3. Delivery: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "Presents simplified explanation with audio 'Suno' button for listening.\n\n", options: { color: DARK_SLATE } },
    { text: "4. Encryption & Vault: ", options: { bold: true, color: BLUE_SECURITY } },
    { text: "User clicks 'Save to Vault' ➔ Encrypted via AES-256 and stored in MongoDB.\n\n", options: { color: DARK_SLATE } },
    { text: "5. Structured AI Chat: ", options: { bold: true, color: ACCENT_CORAL } },
    { text: "Users ask symptom queries and receive formatted OTC & home care advice.", options: { color: DARK_SLATE } },
  ];

  slide.addText(flow, { x: 0.8, y: 1.6, w: 11.5, h: 4.8, fontSize: 16 });
}

// Slide 6: Build Process
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Build Process & Architecture", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const build = [
    { text: "• Frontend: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "React 19, Vite 7, Tailwind CSS v4, Recharts, Responsive Mobile Drawer.\n\n", options: { color: DARK_SLATE } },
    { text: "• Backend: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "Node.js, Express 5, RESTful Endpoints, 25MB Body Payload Support, IPv4 DNS routing.\n\n", options: { color: DARK_SLATE } },
    { text: "• Database: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "MongoDB Atlas Cloud, Mongoose Schemas with indexed user relations.\n\n", options: { color: DARK_SLATE } },
    { text: "• Cryptography: ", options: { bold: true, color: BLUE_SECURITY } },
    { text: "AES-256-CBC cipher with dynamic Initialization Vectors (IVs) & Bcrypt hashing.\n\n", options: { color: DARK_SLATE } },
    { text: "• GenAI & Vision: ", options: { bold: true, color: ACCENT_CORAL } },
    { text: "Google Gemini 3.5 Flash-Lite & 3.8 Flash with multi-model fallback & retry backoff.\n\n", options: { color: DARK_SLATE } },
    { text: "• Voice Speech: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "HTML5 Web Speech Synthesis API (hi-IN, bn-IN, en-IN).", options: { color: DARK_SLATE } },
  ];

  slide.addText(build, { x: 0.8, y: 1.6, w: 11.5, h: 4.8, fontSize: 15 });
}

// Slide 7: Impact & Use Case
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Impact & Use Case", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const impact = [
    { text: "• Rural & Semi-Urban Women:\n", options: { bold: true, color: PRIMARY_TEAL, fontSize: 17 } },
    { text: "Demystifies medical prescriptions, ultrasound results, and unlocks ₹5,000+ government maternity benefits without relying on middlemen.\n\n", options: { color: DARK_SLATE, fontSize: 15 } },
    { text: "• Community Health Workers (ASHA & Anganwadi):\n", options: { bold: true, color: PRIMARY_TEAL, fontSize: 17 } },
    { text: "Functions as a digital pocket copilot during door-to-door visits to explain test metrics in regional dialects.\n\n", options: { color: DARK_SLATE, fontSize: 15 } },
    { text: "• Dignity & Data Protection:\n", options: { bold: true, color: BLUE_SECURITY, fontSize: 17 } },
    { text: "AES-256 zero-knowledge encryption ensures women's reproductive and sensitive health logs remain strictly confidential.", options: { color: DARK_SLATE, fontSize: 15 } }
  ];

  slide.addText(impact, { x: 0.8, y: 1.6, w: 11.5, h: 4.8 });
}

// Slide 8: Future Scope
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Future Scope", {
    x: 0.8,
    y: 0.6,
    w: 10,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: PRIMARY_TEAL,
  });

  const scope = [
    "1. WhatsApp & IVR Integration:\nAllowing users to forward report photos or call a toll-free number for audio explanations without needing high-end smartphones.",
    "2. Offline-First Progressive Web App (PWA):\nLocal SQLite/IndexedDB encryption for remote village clinics lacking continuous cellular connectivity.",
    "3. Teleconsultation Integration:\n1-Click connection to certified Ayushman Arogya Mandir (PHC) government medical officers.",
    "4. Multilingual Prescription Handwriting OCR:\nCustom edge-model trained on Indian doctors' cursive handwriting."
  ];

  let yPos = 1.6;
  scope.forEach((item) => {
    slide.addText(item, { x: 0.8, y: yPos, w: 11.5, h: 1.0, fontSize: 15, color: DARK_SLATE });
    yPos += 1.15;
  });
}

// Slide 9: Thank You
{
  const slide = pptx.addSlide();
  slide.background = { color: BG_COLOR };

  slide.addText("Thank You!", {
    x: 0.8,
    y: 2.2,
    w: 11.5,
    h: 1.2,
    fontSize: 54,
    bold: true,
    color: PRIMARY_TEAL,
  });

  slide.addText("SakhiCare — Empowering Community Health with AI & Privacy", {
    x: 0.8,
    y: 3.5,
    w: 11.5,
    h: 0.6,
    fontSize: 20,
    color: DARK_SLATE,
  });

  const details = [
    { text: "• Live Demo: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "http://localhost:5173\n", options: { color: DARK_SLATE } },
    { text: "• GitHub: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "github.com/YourUsername/SHA-Smart-Health-Assistant-\n", options: { color: DARK_SLATE } },
    { text: "• Event: ", options: { bold: true, color: PRIMARY_TEAL } },
    { text: "Pune Hacks by Nerds Room & PW Institute of Innovation", options: { color: DARK_SLATE } }
  ];

  slide.addText(details, { x: 0.8, y: 4.4, w: 11.5, h: 2.0, fontSize: 16 });
}

// Export presentation
const outputPath = "c:/Users/Admin/Desktop/PuneHacks_SakhiCare_Presentation.pptx";
await pptx.writeFile({ fileName: outputPath });
console.log("Successfully generated presentation at:", outputPath);
