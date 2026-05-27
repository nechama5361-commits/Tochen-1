import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const addProfile = async (uid, profileName) => {
  const profilesRef = collection(db, 'users', uid, 'profiles');
  await addDoc(profilesRef, {
    name: profileName,
    colorValue: "#D4AF37", // ניתן להוסיף בחירת צבע
    isMain: false,
    favorites: [],
    recentlyViewed: [],
    videoPositions: {},
    createdAt: serverTimestamp()
  });
};