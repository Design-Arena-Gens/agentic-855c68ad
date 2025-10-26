declare module "firebase/app" {
  export type FirebaseApp = any;
  export const initializeApp: any;
  export const getApps: any;
  export const getApp: any;
}

declare module "firebase/auth" {
  export type Auth = any;
  export const getAuth: any;
  export const GoogleAuthProvider: any;
  export const signInWithPopup: any;
  export const createUserWithEmailAndPassword: any;
  export const signInWithEmailAndPassword: any;
  export const onAuthStateChanged: any;
  export const signOut: any;
  export type User = any;
  export type UserCredential = any;
}

declare module "firebase/firestore" {
  export type Firestore = any;
  export const getFirestore: any;
  export const doc: any;
  export const getDoc: any;
  export const setDoc: any;
  export const updateDoc: any;
  export const arrayUnion: any;
  export const collection: any;
  export const addDoc: any;
  export const query: any;
  export const where: any;
  export const getDocs: any;
}
