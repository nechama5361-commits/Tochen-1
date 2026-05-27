function getLocalizedField(data, field, language) {
  if (language === "hebrew") return data[field + "He"];
  return data[field + "En"]; // אנגלית כברירת מחדל
}

// דוגמה לשימוש:
// const videoTitle = getLocalizedField(videoData, 'title', 'hebrew');