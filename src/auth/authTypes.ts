import type { User } from "firebase/auth"

// Tipo de perfil que viene de tu backend
export type UserProfile = {
  username: string;
  bio: string;
  photoUrl?: string;
  savedLearnmaps: string[];
};

export type AuthContextType = {
  user: User | null | undefined;        // Firebase
  profile: UserProfile | null; // Backend
};