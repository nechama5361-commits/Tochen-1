async function updateRecentlyViewed(uid, profileId, videoId) {
  const profileRef = doc(db, `users/${uid}/profiles`, profileId);
  const profileSnap = await getDoc(profileRef);
  
  if (profileSnap.exists()) {
    let recentlyViewed = profileSnap.data().recentlyViewed || [];
    
    // מסירים את הסרטון אם הוא כבר קיים, כדי להעביר אותו לראש הרשימה
    recentlyViewed = recentlyViewed.filter(id => id !== videoId);
    recentlyViewed.unshift(videoId); // הוספה להתחלה
    
    // חותכים ל-20 פריטים מקסימום
    if (recentlyViewed.length > 20) {
      recentlyViewed = recentlyViewed.slice(0, 20);
    }
    
    await updateDoc(profileRef, { recentlyViewed });
  }
}