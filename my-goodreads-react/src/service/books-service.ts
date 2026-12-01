import { publicInstance } from "../api/api";

export type Books = {
  id: string;
  user_id: string;
  book_cover: string | null;
  title: string;
  author: string;
  description: string;
  status: string;
  rating: number;
  notes: string;
  started_at: string;
  completed_at: string;
  created_at: string;
  updated_at: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function fetchBookData() {
  const result = await publicInstance.get<Books[]>("/books");
  return result.data;
}

export function getCoverUrl(cover: string | null): string | null {
  if (!cover) return null;
  if (cover.startsWith("http")) return cover;
  return `${API_BASE_URL}/uploads/covers/${cover.replace(/^\//, "")}`;
}
