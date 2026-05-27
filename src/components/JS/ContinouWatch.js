const saveWatchHistory = (title, img, link, currentTime) => {
  let history = JSON.parse(localStorage.getItem('watchHistory')) || [];
  
  // אם הסרטון כבר קיים – נעדכן את הזמן ואת חותמת הזמן, אחרת נצרף
  const existingIndex = history.findIndex(item => item.link === link);
  if (existingIndex > -1) {
    history[existingIndex].time = currentTime;
    history[existingIndex].timestamp = Date.now();
  } else {
    history.push({ title, img, link, time: currentTime, timestamp: Date.now() });
  }

  localStorage.setItem('watchHistory', JSON.stringify(history));
};