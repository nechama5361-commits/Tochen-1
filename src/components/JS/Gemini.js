import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("YOUR_GEMINI_API_KEY");

export async function analyzeVideo(videoUrl) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
You are a video metadata analyzer.

Analyze this video URL:
${videoUrl}

Return ONLY valid JSON.

JSON structure:
{
  "titleHe": "",
  "titleEn": "",
  "descriptionHe": "",
  "descriptionEn": "",
  "guestNameHe": "",
  "hostNameHe": "",
  "keywords": [],
  "mainCategoryHe": "פודקאסטים",
  "mainCategoryEn": "Podcasts",
  "subCategoryHe": "",
  "subCategoryEn": "",
  "videoLanguage": "hebrew"
}
`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  return JSON.parse(text);
}