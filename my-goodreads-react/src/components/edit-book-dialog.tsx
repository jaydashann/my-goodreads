import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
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

  const [status, setStatus] = useState(book?.status);
  const [ratings, setRatings] = useState(book?.rating);
  const [value, setValue] = useState<DateValueType>({
    startDate: null,
    endDate: null,
  });

  const editMutation = useMutation({
    mutationFn: updateBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["BOOK_DATA"] });
      queryClient.invalidateQueries({ queryKey: ["BOOK_DATA", book?.id] });
      onOpenChange(false);
    },
    onError: (error) => {
      console.log("Failed to update book", error);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-primary overflow-visible sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Edit Book</DialogTitle>
        </DialogHeader>
        {book && (
          <form>
            <div className="flex-col">
              <input
                className="bg-primary mb-4 appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-black leading-tight focus:outline-none focus:shadow-outline"
                id="title"
                type="text"
                value={book.title}
                // onChange={(e) => setTitle(e.target.value)}
              ></input>
              <input
                className="bg-primary mb-4 appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
                id="author"
                type="text"
                value={book.author}
                // onChange={(e) => setAuthor(e.target.value)}
              ></input>
              <textarea
                className="bg-primary resize-y appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
                id="description"
                value={book.description}
                // onChange={(e) => setDescription(e.target.value)}
              ></textarea>
              <div className="bg-white flex pt-1">
                <Dropdown
                  options={Object.keys(STATUS_VALUES)}
                  value={book.status}
                  onChange={setStatus}
                />

                <StarRating value={book.rating} onChange={setRatings} />
              </div>
              <div className="bg-primary border-1 border-zinc-500/30 rounded-xl w-full mb-4">
                <Datepicker
                  popoverDirection="up"
                  primaryColor={"emerald"}
                  value={book.started_at}
                  onChange={(newValue) => setValue(newValue)}
                  showShortcuts={false}
                  inputClassName={
                    "w-full text-textcolor text-md bg-primary pl-3 p-2 rounded-xl"
                  }
                />
              </div>

              <textarea
                className="bg-primary resize-y appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 mb-1 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
                id="notes"
                value={book.notes}
                // onChange={(e) => setNotes(e.target.value)}
              ></textarea>

              <label className="text-sm text-black font-small">
                Upload Book Cover
              </label>
              <input
                className="p-2 mb-4 mt-1 cursor-pointer bg-primary border-1 border-zinc-500/30 text-gray-400 text-sm rounded-xl rounded-base focus:ring-brand focus:border-brand block w-full  file:bg-white file:text-gray-400 hover:file:bg-gray-300/50 file:p-1 file:pr-2 file:pl-2 file:rounded file:mr-2 file:ml-1"
                id="file_input"
                type="file"
                // onChange={(e) => setCover(e.target.value)}
              ></input>

              <div className="flex justify-end mt-2">
                <Button
                  className="bg-secondary text-white hover:bg-secondary/80"
                  type="submit"
                  disabled={editMutation.isPending}
                >
                  {editMutation.isPending ? "Adding..." : "Add"}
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
