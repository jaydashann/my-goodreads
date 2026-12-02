import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Datepicker, { type DateValueType } from "react-tailwindcss-datepicker";
import { createBook } from "../service/books-service";
import { STATUS_VALUES } from "../types/books";
import Dropdown from "./dropdown";
import StarRating from "./star-rating";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

type AddBookProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function AddBook({ open, onOpenChange }: AddBookProps) {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Want To Read");
  const [ratings, setRatings] = useState(2.5);
  const [notes, setNotes] = useState("");
  const [cover, setCover] = useState<File | null>(null);
  const [value, setValue] = useState<DateValueType>({
    startDate: null,
    endDate: null,
  });

  const toDateString = (d: Date | string | null | undefined) => {
    if (!d) return null;
    const date = new Date(d);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setDescription("");
    setStatus("Want To Read");
    setRatings(2.5);
    setNotes("");
    setCover(null);
    setValue({ startDate: null, endDate: null });
  };

  const addMutation = useMutation({
    mutationFn: createBook,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["BOOK_DATA"] });
      resetForm();
      onOpenChange(false);
    },
    onError: (error) => {
      console.log("Failed to add book", error);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    addMutation.mutate({
      title,
      author,
      description,
      status: STATUS_VALUES[status],
      rating: ratings,
      notes,
      started_at: toDateString(value?.startDate),
      completed_at: toDateString(value?.endDate),
      book_cover: cover,
    });
    console.log("status:", status);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-primary overflow-visible sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Book</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="flex-col">
            <input
              className="bg-primary mb-4 appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-black leading-tight focus:outline-none focus:shadow-outline"
              id="title"
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            ></input>
            <input
              className="bg-primary mb-4 appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
              id="author"
              type="text"
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            ></input>
            <textarea
              className="bg-primary resize-y appearance-none border-1 border-zinc-500/30 rounded-xl w-full py-2 px-3 text-textcolor leading-tight focus:outline-none focus:shadow-outline"
              id="description"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
            <div className="bg-white flex pt-1">
              <Dropdown
                options={Object.keys(STATUS_VALUES)}
                value={status}
                onChange={setStatus}
              />

              <StarRating value={ratings} onChange={setRatings} />
            </div>
            <div className="bg-primary border-1 border-zinc-500/30 rounded-xl w-full mb-4">
              <Datepicker
                placeholder="Date Started and Finished"
                popoverDirection="up"
                primaryColor={"emerald"}
                value={value}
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
              placeholder="Notes"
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
              onChange={(e) => setCover(e.target.files?.[0] ?? null)}
            ></input>

            <div className="flex justify-end mt-2">
              <Button
                className="bg-secondary text-white hover:bg-secondary/80"
                type="submit"
                disabled={addMutation.isPending}
              >
                {addMutation.isPending ? "Adding..." : "Add"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { AddBook };
