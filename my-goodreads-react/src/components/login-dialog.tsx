import { zodResolver } from "@hookform/resolvers/zod";
import { DialogDescription } from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { publicInstance } from "../api/api";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "../components/ui/form";
import { Input } from "../components/ui/input";
import { handleErrorWithToastNotification } from "../lib/toast";
import type { UserCredentials } from "../types/users";
import PasswordInput from "./password-input";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

const FormSchema = z.object({
  email: z.string().min(2, {
    message: "Email must be atleast 2 characters.",
  }),
  password: z.string().min(8, {
    message: "Password must be atleast 8 characters.",
  }),
});

type LoginDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function LoginDialog({ open, onOpenChange }: LoginDialogProps) {
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutateAsync: asyncLogin, isPending } = useMutation({
    mutationFn: async (credentials: UserCredentials) => {
      const response = await publicInstance.post("/auth/login", credentials);
      return response;
    },
    onError: (error) => {
      handleErrorWithToastNotification({
        error,
      });
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    try {
      await asyncLogin({
        email: data.email.trim(),
        password: data.password.trim(),
      });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white border-primary overflow-visible sm:max-w-[600px]">
        <DialogHeader className="flex flex-col items-start text-left w-full">
          <DialogTitle className="text-3xl">Welcome</DialogTitle>
          <DialogDescription className="text-sm">
            Log in to discover more books just for you
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    {/* <FormLabel>Email</FormLabel> */}
                    <FormControl>
                      <Input
                        className="mt-2 h-15 rounded-xl"
                        placeholder="Email"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-3">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    {/* <FormLabel>Password</FormLabel> */}
                    <FormControl>
                      <PasswordInput
                        className="h-15 rounded-xl"
                        placeholder="Password"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-5">
              <Button
                type="submit"
                disabled={isPending}
                className="pl-25 pr-25"
              >
                Login
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export { LoginDialog };
