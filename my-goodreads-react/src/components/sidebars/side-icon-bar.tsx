import { useState } from "react";
import { AiFillMessage, AiOutlineMessage } from "react-icons/ai";
import { FaBookOpenReader } from "react-icons/fa6";
import { GoHome, GoHomeFill } from "react-icons/go";
import { IoMdSettings } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { MdAddBox, MdOutlineAddBox } from "react-icons/md";
import { PiBell, PiBellFill } from "react-icons/pi";
import { RiCollageFill, RiCollageLine } from "react-icons/ri";
import { useLocation, useNavigate } from "react-router-dom";
import { IconLabel } from "../ui/hover-label";
import AddBookBar from "./add-book-bar";
import MessageBar from "./message-bar";
import SettingsBar from "./settings-bar";
import UpdatesBar from "./updates-bar";

export default function SideIconBar() {
  const [bookPanel, setBookPanel] = useState(false);
  const [settingsPanel, setSettingsPanel] = useState(false);
  const [updatesPanel, setUpdatesPanel] = useState(false);
  const [messagePanel, setMessagePanel] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dashboard = location.pathname === "/dashboard";
  const [panel, setPanel] = useState(false);

  return (
    <div className="flex">
      <div className="flex flex-col justify-between w-18 shrink-0 h-full bg-background border-r border-sideborder">
        <div className="flex flex-col items-center">
          <div className="text-3xl text-secondary mt-6 m-4">
            <IconLabel
              icon={FaBookOpenReader}
              label="Home"
              onClick={() => navigate("/dashboard")}
              variant={"side"}
              textVariant={"side"}
            />
          </div>
          <div className="text-3xl m-5">
            <IconLabel
              icon={dashboard ? GoHomeFill : GoHome}
              label="Home"
              onClick={() => navigate("/dashboard")}
              variant={"side"}
              textVariant={"side"}
            />
          </div>
          <div className="text-3xl m-3">
            <IconLabel
              icon={dashboard ? RiCollageLine : RiCollageFill}
              label="Your books"
              onClick={() => navigate("/profile")}
              variant={"side"}
              textVariant={"side"}
            />
          </div>
          <div className="text-3xl m-6">
            <IconLabel
              icon={bookPanel ? MdAddBox : MdOutlineAddBox}
              label="Create"
              onClick={() => setBookPanel((curr) => !curr)}
              variant={"side"}
              textVariant={"side"}
            />
          </div>
          <div className="text-3xl m-2">
            <IconLabel
              icon={updatesPanel ? PiBellFill : PiBell}
              label="Updates"
              onClick={() => setUpdatesPanel((curr) => !curr)}
              variant={"side"}
              textVariant={"side"}
            />
          </div>
          <div className="text-3xl m-6">
            <IconLabel
              icon={messagePanel ? AiFillMessage : AiOutlineMessage}
              label="Messages"
              onClick={() => setMessagePanel((curr) => !curr)}
              variant={"side"}
              textVariant={"side"}
            />
          </div>
        </div>
        <div className="flex flex-col items-center m-5 mt-110">
          <div className="text-3xl">
            <IconLabel
              icon={settingsPanel ? IoMdSettings : IoSettingsOutline}
              label="Settings & Support"
              variant={"side"}
              textVariant={"side"}
              onClick={() => setSettingsPanel((curr) => !curr)}
            />
          </div>
        </div>
      </div>

      <AddBookBar open={bookPanel} onClose={() => setBookPanel(false)} />
      <SettingsBar
        open={settingsPanel}
        onClose={() => setSettingsPanel(false)}
      />
      <UpdatesBar open={updatesPanel} onClose={() => setUpdatesPanel(false)} />
      <MessageBar open={messagePanel} onClose={() => setMessagePanel(false)} />
    </div>
  );
}
