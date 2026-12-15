import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CgProfile } from "react-icons/cg";
import { SlArrowDown } from "react-icons/sl";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { publicInstance } from "../../api/api";
import FilterBar from "../../components/filter-bar";
import { LoginDialog } from "../../components/login-dialog";
import PasswordInput from "../../components/password-input";
import SearchFilter from "../../components/search-filter";
import SideIconBar from "../../components/sidebars/side-icon-bar";
import Tiles from "../../components/tiles";
import { Button } from "../../components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "../../components/ui/form";
import { IconLabel } from "../../components/ui/hover-label";
import { Input } from "../../components/ui/input";
import { handleErrorWithToastNotification } from "../../lib/toast";
import type { UserCredentials } from "../../types/users";

export default function Login() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen">
      <div className="h-full min-w-0 flex-1 overflow-y-auto">
        <div className="flex w-full items-center gap-3 p-4">
          <div className="min-w-0 flex-1">
            <SearchFilter />
          </div>
          <Button
            className="bg-secondary text-white hover:bg-secondary/80"
            type="submit"
            onClick={() => setIsOpen(true)}
          >
            Log in
          </Button>
          <Button
            className="bg-primary text-black hover:bg-black/20"
            type="submit"
          >
            Sign up
          </Button>
        </div>
        <LoginDialog open={isOpen} onOpenChange={setIsOpen} />
      </div>
    </div>
  );

  // return (
  //   <main>
  //     <div className="flex h-screen w-screen">
  //       <div className="w-2/3 h-full bg-background flex items-center justify-center text-black">
  //         logo
  //       </div>
  //       <div className="w-1/3 h-full bg-secondary flex items-center justify-center text-background">
  //         <div className="p-2 overflow-hidden">
  //
  //         </div>
  //       </div>
  //     </div>
  //   </main>
  // );
}
