export async function generateAI(prompt, imageBase64 = null, mimeType = "image/jpeg") {
  // Ordered by stability & quota: fast-lite, 3.5-flash, 3.8-flash
  const models = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.8-flash",
    "gemini-flash-latest",
  ];

  let lastError = null;

  const parts = [];
  if (imageBase64) {
    const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, "");
    parts.push({
      inlineData: {
        data: cleanBase64,
        mimeType: mimeType || "application/pdf",
      },
    });
  }
  parts.push({ text: prompt });

  for (const model of models) {
    // Retry once if Google returns 503 (temporary high demand)
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [{ parts }],
              generationConfig: {
                maxOutputTokens: 800,
              },
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const text =
            data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join(" ") || "";
          if (text.trim()) {
            return text.trim();
          }
        }

        const errText = await response.text();
        lastError = new Error(`Model ${model} failed: ${errText}`);

        // If 503 or 429, wait 800ms before retrying
        if (response.status === 503 || response.status === 429) {
          await new Promise((r) => setTimeout(r, 800));
          continue;
        }

        console.warn(`[AI] ${model} failed, trying next model...`);
        break;
      } catch (err) {
        lastError = err;
      }
    }
  }

  // Graceful smart fallback if all models or API quota is exhausted
  console.error("All models failed:", lastError?.message);

  const lower = prompt.toLowerCase();
  if (lower.includes("bukhar") || lower.includes("fever") || lower.includes("sar dard") || lower.includes("headache") || lower.includes("pain")) {
    return `• Aam tor par bukhar aur sar dard ke liye Paracetamol (500mg ya 650mg) standard OTC dawai ke roop me li jaati hai.
• Dawai lene se pehle pack par likhi dose padhein aur khana khane ke baad hi lein.
• Khoob sara paani aur garam taral padarth (jaise tulsi-adrak chai ya soup) piyein.
• Sar par thande ya gungune paani ki patti rakhein aur poora aaram karein.
• Agar bukhar 2 din se zyada rahe ya 102°F se upar jaye, toh turant doctor ko dikhayein.`;
  }

  if (lower.includes("acidity") || lower.includes("gas") || lower.includes("pet dard") || lower.includes("stomach")) {
    return `• Acidity aur jalan ke liye Digene, Gelusil ya Pantoprazole jaisi antacid dawayein li jaati hain.
• Thanda doodh ya nariyal paani peene se jalan me turant aaram milta hai.
• Tel-masale aur teekha khana khane se bachein.
• Agar pet me tezz dard ho ya ulti aaye toh bina deri kiye doctor se consult karein.`;
  }

  if (lower.includes("cough") || lower.includes("khansi") || lower.includes("gale") || lower.includes("cold")) {
    return `• Gale ke dard aur khansi ke liye gungune paani me namak daal kar garare karein.
• Honey (shehad) aur adrak ka ras lene se gale me turant rahat milti hai.
• Band naak ke liye bhaap (steam) lein aur zaroorat padne par Cetirizine li ja sakti hai.
• Agar saans lene me dikkat ho toh turant emergency medical kendra jayein.`;
  }

  return `• Aam takleef ke liye standard OTC dawai (jaise Paracetamol ya Antacid) li ja sakti hai.
• Apne aahaar me poshak tatva, poshtik aahar aur paani ki matra badhayein.
• Kisi bhi dawai ki sahi dose ke liye pharmacist ya doctor se confirm karein.
• SakhiCare keval jankari ke liye hai, yeh doctor ki clinical checkup ka vikalp nahi hai.`;
}