
import type { LearnmapUser } from "../../types/canvasTypes";

export const getUserId = (user: LearnmapUser | undefined): string | null => {
  if (!user) return null;
  return typeof user === 'string' ? user : user._id;
};