import { collection, getDocs } from "firebase/firestore";

async function fetchAllVideos() {
  const querySnapshot = await getDocs(collection(db, "videos"));
  const videos = [];
  querySnapshot.forEach((doc) => {
    videos.push({ id: doc.id, ...doc.data() });
  });
  return videos;
}