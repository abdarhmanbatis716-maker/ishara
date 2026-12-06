export interface UserProfile {
  name: string;
  grade: string;
  role: string;
  city: string;
}

const KEY = "ishara-user-profile";

export function getProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as UserProfile;
    if (!p.name) return null;
    return p;
  } catch {
    return null;
  }
}

export function saveProfile(p: UserProfile) {
  window.localStorage.setItem(KEY, JSON.stringify(p));
}

export function clearProfile() {
  window.localStorage.removeItem(KEY);
}

export const grades = [
  "الصف الأول الابتدائي",
  "الصف الثاني الابتدائي",
  "الصف الثالث الابتدائي",
  "الصف الرابع الابتدائي",
  "الصف الخامس الابتدائي",
  "الصف السادس الابتدائي",
  "الصف الأول المتوسط",
  "الصف الثاني المتوسط",
  "الصف الثالث المتوسط",
  "الصف الأول الثانوي",
  "الصف الثاني الثانوي",
  "الصف الثالث الثانوي",
];

export const roles = ["طالب", "معلم", "ولي أمر"];
