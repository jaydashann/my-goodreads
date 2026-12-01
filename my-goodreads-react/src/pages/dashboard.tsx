import { CgProfile } from "react-icons/cg";
import { SlArrowDown } from "react-icons/sl";
import FilterBar from "../components/filter-bar";
import SearchFilter from "../components/search-filter";
import SideIconBar from "../components/sidebars/side-icon-bar";
import Tiles from "../components/tiles";
import { IconLabel } from "../components/ui/hover-label";

export default function Dashboard() {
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
        <div className="mt-3 mb-5 ml-8">
          <FilterBar />
        </div>
        <div className="px-4 pb-4">
          <Tiles />
        </div>
      </div>
    </div>
  );
}
