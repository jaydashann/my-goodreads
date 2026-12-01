import { CgProfile } from "react-icons/cg";
import { SlArrowDown } from "react-icons/sl";
import SearchFilter from "../components/search-filter";
import SideIconBar from "../components/sidebars/side-icon-bar";
import { IconLabel } from "../components/ui/hover-label";

export default function YourBooks() {
  return (
    <div className="flex h-screen w-screen">
      <SideIconBar />

      <div className="h-full min-w-0 flex-1 overflow-y-auto">
        <div className="flex w-full items-center gap-3 p-4">
          <div className="min-w-0 flex-1">
            <SearchFilter />
          </div>
          <IconLabel
            icon={CgProfile}
            label="Your Profile"
            variant={"profile"}
            textVariant={"profile"}
          />
          <button className="rounded transition-all hover:bg-grayscale/10 p-1">
            {/* <AccountsIcon icon={IoIosArrowDown} label="Accounts" /> */}
            <IconLabel
              icon={SlArrowDown}
              label="Accounts"
              variant={"account"}
              textVariant={"account"}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
