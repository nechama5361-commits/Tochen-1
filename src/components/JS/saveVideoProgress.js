async function saveVideoProgress(uid, profileId, videoId, currentSeconds, totalSeconds) {
  const profileRef = doc(db, `users/${uid}/profiles`, profileId);
  
  // מעדכנים את ה-Map ב-Firestore
  await updateDoc(profileRef, {
    [`videoPositions.${videoId}`]: {
      position: currentSeconds,
      duration: totalSeconds
    }
  });
}