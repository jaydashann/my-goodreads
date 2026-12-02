import { publicInstance } from "../api/api";
import type { Book, NewBook } from "../types/books";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type UpdateBookInput = {
  id: string;
  payload: Partial<Book>;
};

export async function fetchBookData() {
  const result = await publicInstance.get<Book[]>("/books");
  return result.data;
}

export function getCoverUrl(cover: string | null): string | null {
  if (!cover) return null;
  if (cover.startsWith("http")) return cover;
  return `${API_BASE_URL}/uploads/covers/${cover.replace(/^\//, "")}`;
}

export async function createBook(book: NewBook) {
  const result = await publicInstance.post<Book[]>(`/books`, book);
  return result.data;
}

export async function deleteBook(id: string) {
  const result = await publicInstance.delete<Book[]>(`/books/${id}`);
  return result.data;
}

export const updateBook = async ({ id, payload }: UpdateBookInput) => {
  const result = await publicInstance.patch<Book[]>(`/books/${id}`, payload);
  return result;
};
