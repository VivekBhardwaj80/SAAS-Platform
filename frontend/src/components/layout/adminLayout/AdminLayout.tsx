import { Outlet } from "react-router-dom";
import AdminSidebar from "../../admin/AdminSidebar";
import AdminTopBar from "../../admin/AdminTopbar";
import { useState } from "react";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div className="min-h-screen flex ">
      {/* SideBar hidden for mobile, show on others */}
      <AdminSidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <div className="flex-1 md:ml-48 lg:ml-55 transition-all duration-300 bg-linear-to-tl from-[#000000] via-[#0c0c0c] to-[#1c1b1b]">
        <AdminTopBar setIsOpen={setIsOpen} />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
