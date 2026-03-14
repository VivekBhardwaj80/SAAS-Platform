import { Menu, Settings, Settings2 } from "lucide-react";
import { Activity } from "react";
import {
  HomeIcon,
  UserIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import { Link, useLocation } from "react-router-dom";

type sidebarProps = {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
};
export const links = [
  { name: "Dashboard", icon: HomeIcon, path: "/admin/dashboard" },
  { name: "Users", icon: UserIcon, path: "/admin/user" },
  { name: "Question-Generate", icon: AcademicCapIcon, path: "/admin/generate" },
  { name: "Interviews", icon: AcademicCapIcon, path: "/admin/interviews" },
  { name: "Analytics", icon: Settings2, path: "/admin/analytics" },
  { name: "Reports", icon: BriefcaseIcon, path: "/admin/reports" },
  { name: "Settings", icon: Settings, path: "/admin/settings" },
];

const AdminSidebar = ({ isOpen, setIsOpen }: sidebarProps) => {
  const location = useLocation();

  return (
    <>
      {/* mobile view */}
      <Activity mode={isOpen ? "hidden" : "visible"}>
        <div>
          <Menu
            size={20}
            onClick={() => setIsOpen(true)}
            className="h-6 w-6 text-gray-300 hover:text-white"
          />
        </div>
      </Activity>

      <div
        className={`
          fixed top-0 left-0 h-screen md:w-50 lg:w-61 bg-linear-to-b from-[#313140] to-[#3f3d41] text-white shadow-xl z-40 transition-transform duration-300 ease-in-out transform${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:block
        `}
        style={{
          // Force display block on md and above regardless of isOpen
          display:
            window.innerWidth >= 768 ? "block" : isOpen ? "block" : "none",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-2 py-3 shadow-md md:px-6 border-b border-gray-800">
          <h2 className="text-xl font-bold">Interview AI</h2>

          {/* Close button - only on mobile */}
          <button className="md:hidden" onClick={() => setIsOpen(false)}>
            <XMarkIcon className="h-5 w-5 text-gray-300 hover:text-white" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-3">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center px-6 py-3 my-1 text-white/90 rounded-lg transition-all duration-200 hover:bg-white/15 active:bg-white/25 ${location.pathname === link.path ? "bg-[#21ddeb]" : ""}`}
            >
              <link.icon className="h-5 w-5 mr-3" />
              <span className="font-medium">{link.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default AdminSidebar;
