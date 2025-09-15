import { Outlet, Link } from "react-router-dom";
import UserSidebar from "../components/nav/UserSidebar";

export default function UserLayout(){
  return (
    <div className="flex min-h-screen">
      <UserSidebar />
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-end gap-3 px-4 py-3 border-b dark:border-slate-800">
          <Link to="/logout" className="px-3 py-1.5 rounded-lg text-sm bg-slate-900 text-white hover:bg-slate-800">
            Logout
          </Link>
        </div>
        <div className="p-6 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
