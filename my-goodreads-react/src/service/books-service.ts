import { publicInstance } from "../api/api";
import type { Book, NewBook } from "../types/books";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

type UpdateBookInput = {
  id: string;
  payload: Partial<Omit<Book, "book_cover" | "started_at" | "completed_at">> & {
    book_cover?: File | null;
    started_at?: string | null;
    completed_at?: string | null;
  };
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
  const { book_cover, ...fields } = book;
  const formData = new FormData();

  Object.entries(fields).forEach(([keyof, value]) => {
    if (value !== null) formData.append(keyof, String(value));
  });

  if (book_cover) {
    formData.append("book_cover", book_cover);

    const result = await publicInstance.post<Book[]>("/books", formData);
    return result.data;
  }
}

export async function deleteBook(id: string) {
  const result = await publicInstance.delete<Book[]>(`/books/${id}`);
  return result.data;
}

export const updateBook = async ({ id, payload }: UpdateBookInput) => {
  const { book_cover, ...fields } = payload;
  const formData = new FormData();

  Object.entries(fields).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      formData.append(key, String(value));
    } else if (
      value === null &&
      (key === "started_at" || key === "completed_at")
    ) {
      formData.append(key, "");
    }
  });

  if (book_cover) {
    formData.append("book_cover", book_cover);
  }

  const result = await publicInstance.patch<Book[]>(`/books/${id}`, formData);
  return result.data;
};
