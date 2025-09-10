import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth } from "../firebase";

export const login = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email, password)

export const signup = (email: string, password: string) =>
  createUserWithEmailAndPassword(auth, email, password)

export const logout = () => signOut(auth)

export const updateUserProfile = async (name: string, photoURL?: string) => {
  if (!auth.currentUser) throw new Error("No user logged in")

  return updateProfile(auth.currentUser, {
    displayName: name,
    photoURL: photoURL || undefined,
  })
}