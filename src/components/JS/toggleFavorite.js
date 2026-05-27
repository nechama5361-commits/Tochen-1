async function toggleFavorite(uid, profileId, videoId, isFavorite) {
  const profileRef = doc(db, `users/${uid}/profiles`, profileId);
  
  await updateDoc(profileRef, {
    favorites: isFavorite ? arrayUnion(videoId) : arrayRemove(videoId)
  });
}