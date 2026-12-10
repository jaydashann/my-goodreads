import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import Datepicker, { type DateValueType } from "react-tailwindcss-datepicker";
import { updateBook } from "../service/books-service";
import type { Book } from "../types/books";
import { STATUS_VALUES } from "../types/books";
import Dropdown from "./dropdown";
import StarRating from "./star-rating";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

type EditBookProps = {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function EditBook({ book, open, onOpenChange }: EditBookProps) {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [rating, setRating] = useState(2.5);
  const [notes, setNotes] = useState("");
  const [cover, setCover] = useState<File | null>(null);
  const [dates, setDates] = useState<DateValueType>({
    startDate: null,
    endDate: null,
  });
  const coverInputRef = useRef<HTMLInputElement>(null);

  const toDateString = (date: Date | string | null | undefined) => {
    if (!date) return null;
    if (typeof date === "string") return date.slice(0, 10);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    if (!book) return;

    setTitle(book.title);
    setAuthor(book.author);
    setDescription(book.description);
    setNotes(book.notes);
    setRating(book.rating);
    setStatus(
      Object.keys(STATUS_VALUES).find(
        (label) => STATUS_VALUES[label] === book.status,
      ) ?? "Want To Read",
    );
    setDates({
      startDate: book.started_at || null,
      endDate: book.completed_at || null,
    });
    setCover(null);
    if (coverInputRef.current) coverInputRef.current.value = "";
  }, [book, open]);

  const editMutation = useMutation({
    mutationFn: updateBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["BOOK_DATA"] });
      queryClient.invalidateQueries({ queryKey: ["BOOK_DATA", book?.id] });
      onOpenChange(false);
    },
    onError: (error) => {
      console.error("Failed to update book", error);
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!book) return;

    editMutation.mutate({
      id: book.id,
      payload: {
        title,
        author,
        description,
        status: STATUS_VALUES[status],
        rating,
        notes,
        started_at: toDateString(dates?.startDate),
        completed_at: toDateString(dates?.endDate),
        book_cover: cover,
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-primary overflow-visible sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Book</DialogTitle>
        </DialogHeader>
        {book && (
          <form onSubmit={handleSubmit}>
            <div className="flex-col">
              <input
                className="bg-primary mb-4 appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-black leading-tight focus:outline-none focus:shadow-outline"
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              ></input>
              <input
                className="bg-primary mb-4 appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
                id="author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              ></input>
              <textarea
                className="bg-primary resize-y appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
              <div className="bg-white flex pt-1">
                <Dropdown
                  options={Object.keys(STATUS_VALUES)}
                  value={status}
                  onChange={setStatus}
                />

                <StarRating value={rating} onChange={setRating} />
              </div>
              <div className="bg-primary border-1 border-zinc-500/30 rounded-xl w-full mb-4">
                <Datepicker
                  popoverDirection="up"
                  primaryColor={"emerald"}
                  value={dates}
                  onChange={(newValue) => setDates(newValue)}
                  showShortcuts={false}
                  inputClassName={
                    "w-full text-textcolor text-md bg-primary pl-3 p-2 rounded-xl"
                  }
                />
              </div>

              <textarea
                className="bg-primary resize-y appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 mb-1 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>

              <label className="text-sm text-black font-small">
                Upload Book Cover
              </label>
              <input
                className="p-2 mb-4 mt-1 cursor-pointer bg-primary border-1 border-zinc-500/30 text-gray-400 text-sm rounded-xl rounded-base focus:ring-brand focus:border-brand block w-full  file:bg-white file:text-gray-400 hover:file:bg-gray-300/50 file:p-1 file:pr-2 file:pl-2 file:rounded file:mr-2 file:ml-1"
                id="file_input"
                type="file"
                accept="image/*"
                ref={coverInputRef}
                onChange={(e) => setCover(e.target.files?.[0] ?? null)}
              ></input>

              <div className="flex justify-end mt-2">
                <Button
                  className="bg-secondary text-white hover:bg-secondary/80"
                  type="submit"
                  disabled={editMutation.isPending}
                >
                  {editMutation.isPending ? "Saving..." : "Save"}
                </Button>
              </div>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export { EditBook };
