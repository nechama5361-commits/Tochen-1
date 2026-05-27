// // import React, { useState } from 'react';
// // import { db } from '../../firebase'; 
// // import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
// // import { GoogleGenerativeAI } from "@google/generative-ai";

// // // המפתח שלך (וודא שאין רווחים סביבו)
// // const GEMINI_API_KEY = "AIzaSyA8ZkxWunYgJWhug9G662SFItQlha-XM-g";

// // export default function AddVideoAutoDark() {
// //   const [videoUrl, setVideoUrl] = useState('');
// //   const [thumbnailUrl, setThumbnailUrl] = useState('');
// //   const [extraInfo, setExtraInfo] = useState(''); 
// //   const [formData, setFormData] = useState({
// //     titleHe: '', titleEn: '', descriptionHe: '', descriptionEn: '',
// //     mainCategoryHe: '', mainCategoryEn: '', subCategoryHe: '', subCategoryEn: '',
// //     seriesNameHe: '', seriesNameEn: '', hostNameHe: '', hostNameEn: '',
// //     guestNameHe: '', guestNameEn: '', videoLanguage: 'hebrew', keywords: ''
// //   });
// //   const [loading, setLoading] = useState(false);
// //   const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });
// //   const [isGenerated, setIsGenerated] = useState(false);

// //   const handleAiGeneration = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setStatusMessage({ text: "⚡ פונה ל-Gemini...", type: 'info' });

// //     try {
// //       const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
// //       const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// //       const promptText = `Analyze this video: ${videoUrl}. Context: ${extraInfo}. 
// //       Return ONLY valid JSON (no markdown, no backticks).
// //       Keys: titleHe, titleEn, descriptionHe, descriptionEn, mainCategoryHe, mainCategoryEn, subCategoryHe, subCategoryEn, seriesNameHe, seriesNameEn, hostNameHe, hostNameEn, guestNameHe, guestNameEn, videoLanguage, keywords.`;

// //       const result = await model.generateContent(promptText);
// //       const response = await result.response;
// //       let text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
      
// //       setFormData(JSON.parse(text));
// //       setIsGenerated(true);
// //       setStatusMessage({ text: "✨ הצלחה!", type: 'success' });
// //     } catch (error) {
// //       console.error(error);
// //       setStatusMessage({ text: `שגיאה: ${error.message}`, type: 'error' });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div style={{ minHeight: '100vh', backgroundColor: '#121212', direction: 'rtl', padding: '40px', color: '#fff' }}>
// //       <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#1e1e1e', padding: '20px', borderRadius: '10px' }}>
// //         <h2>הוספת סרטון (אוטומטי)</h2>
// //         <form onSubmit={handleAiGeneration}>
// //           <input style={inputStyle} value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="קישור וידאו" />
// //           <input style={inputStyle} value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} placeholder="Thumbnail URL" />
// //           <textarea style={inputStyle} value={extraInfo} onChange={(e) => setExtraInfo(e.target.value)} placeholder="מידע נוסף..." />
// //           <button style={btnStyle} disabled={loading}>{loading ? "מעבד..." : "גנרט והוסף"}</button>
// //         </form>
// //         {statusMessage.text && <p style={{ color: statusMessage.type === 'error' ? 'red' : 'green' }}>{statusMessage.text}</p>}
// //       </div>
// //     </div>
// //   );
// // }

// // const inputStyle = { width: '100%', padding: '10px', marginTop: '10px', backgroundColor: '#262626', color: '#fff', border: '1px solid #444', borderRadius: '4px' };
// // const btnStyle = { marginTop: '15px', padding: '12px', backgroundColor: '#e6b800', border: 'none', borderRadius: '6px', cursor: 'pointer', width: '100%' };
























// import React, { useState, useEffect } from "react";
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import {
//   collection,
//   addDoc,
//   serverTimestamp,
// } from "firebase/firestore";
// import { db } from "../../firebase";

// export default function SmartVideoUploader() {

//   const [videoUrl, setVideoUrl] = useState("");
//   const [thumbnailUrl, setThumbnailUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState("");

//   // 🔍 בדיקת ENV ברגע טעינה
//   useEffect(() => {

//     console.log(
//       "GEMINI KEY:",
//       process.env.REACT_APP_GEMINI_API_KEY
//     );

//   }, []);

//   const getGeminiClient = () => {

//     const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

//     if (!apiKey) {

//       throw new Error(
//         "Missing API Key - check .env file"
//       );
//     }

//     return new GoogleGenerativeAI(apiKey);
//   };

//   const parseJsonSafe = (text) => {

//     try {

//       const cleaned = text
//         .replace(/```json/g, "")
//         .replace(/```/g, "")
//         .trim();

//       return JSON.parse(cleaned);

//     } catch (e) {

//       console.error("JSON parse error:", e);

//       return null;
//     }
//   };

//   const analyzeVideo = async () => {

//     setError("");
//     setResult(null);

//     if (!videoUrl) {

//       setError("יש להזין URL של סרטון");

//       return;
//     }

//     try {

//       setLoading(true);

//       const genAI = getGeminiClient();

//       const model = genAI.getGenerativeModel({
//         model: "gemini-1.5-flash",
//       });

//       const prompt = `
// Analyze video and return ONLY JSON:

// ${videoUrl}

// Return:
// {
//   "titleHe": "",
//   "descriptionHe": "",
//   "hostNameHe": "",
//   "guestNameHe": "",
//   "keywords": []
// }
// `;

//       const response = await model.generateContent(prompt);

//       const text = response.response.text();

//       console.log("RAW GEMINI:", text);

//       const parsed = parseJsonSafe(text);

//       if (!parsed) {

//         throw new Error(
//           "Invalid JSON from Gemini"
//         );
//       }

//       setResult(parsed);

//     } catch (err) {

//       console.error(err);

//       setError(err.message);

//     } finally {

//       setLoading(false);
//     }
//   };

//   const saveToDB = async () => {

//     try {

//       if (!result) {

//         setError("אין נתונים לשמירה");

//         return;
//       }

//       setLoading(true);

//       await addDoc(collection(db, "videos"), {

//         ...result,

//         videoUrl,
//         thumbnailUrl,

//         isLive: true,

//         createdAt: serverTimestamp(),
//         updatedAt: serverTimestamp(),
//       });

//       alert("נשמר בהצלחה");

//       setVideoUrl("");
//       setThumbnailUrl("");
//       setResult(null);

//     } catch (err) {

//       console.error(err);

//       setError("שגיאה בשמירה ל-DB");

//     } finally {

//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       style={{
//         padding: 30,
//         maxWidth: 700,
//         margin: "auto",
//         direction: "rtl",
//       }}
//     >

//       <h2>Gemini Video Uploader</h2>

//       <input
//         placeholder="Video URL"
//         value={videoUrl}
//         onChange={(e) =>
//           setVideoUrl(e.target.value)
//         }
//         style={{ width: "100%", padding: 10 }}
//       />

//       <input
//         placeholder="Thumbnail URL"
//         value={thumbnailUrl}
//         onChange={(e) =>
//           setThumbnailUrl(e.target.value)
//         }
//         style={{
//           width: "100%",
//           padding: 10,
//           marginTop: 10,
//         }}
//       />

//       <button
//         onClick={analyzeVideo}
//         disabled={loading}
//         style={{ marginTop: 10 }}
//       >
//         {loading ? "מעבד..." : "נתח סרטון"}
//       </button>

//       {error && (
//         <div style={{ color: "red" }}>
//           {error}
//         </div>
//       )}

//       {result && (
//         <div
//           style={{
//             marginTop: 20,
//             padding: 10,
//             border: "1px solid #ccc",
//           }}
//         >
//           <pre>
//             {JSON.stringify(result, null, 2)}
//           </pre>

//           <button onClick={saveToDB}>
//             שמור למסד נתונים
//           </button>
//         </div>
//       )}

//     </div>
//   );
// }