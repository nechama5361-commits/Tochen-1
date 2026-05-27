// npm run build 
// firebase deploy --only hosting
// match /users/{userId} {
//   allow read, write, create: if request.auth != null && request.auth.uid == userId;

//   match /profiles/{profileId} {
//     allow read, write, create: if request.auth != null && request.auth.uid == userId;
//   }
// }
const db = getFirestore(app);