function searchVideos(videos, searchTerm, language = "hebrew") {
  const term = searchTerm.toLowerCase();
  
  return videos.filter(video => {
    // בוחרים את השדה המתאים בהתאם לשפה (למשל, titleHe או titleEn)
    const title = (language === "hebrew" ? video.titleHe : video.titleEn) || "";
    const description = (language === "hebrew" ? video.descriptionHe : video.descriptionEn) || "";
    const hostName = (language === "hebrew" ? video.hostNameHe : video.hostNameEn) || "";
    const guestName = (language === "hebrew" ? video.guestNameHe : video.guestNameEn) || "";
    const keywords = video.keywords || [];

    return (
      title.toLowerCase().includes(term) ||
      description.toLowerCase().includes(term) ||
      hostName.toLowerCase().includes(term) ||
      guestName.toLowerCase().includes(term) ||
      keywords.some(k => k.toLowerCase().includes(term))
    );
  });
}