import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// User auth/pages
import Login from "./pages/user/Login";
import Logout from "./pages/Logout";

// Admin auth
import AdminLogin from "./pages/admin/Login";
import AdminLogout from "./pages/admin/Logout";

// User pages
import Dashboard from "./pages/user/Dashboard";
import TimesheetWeek from "./pages/user/TimesheetWeek";
import TimesheetHistory from "./pages/user/TimesheetHistory";
import AddWorkLog from "./pages/user/AddWorkLog";
import OrgChart from "./pages/user/OrgChart";
import Performance from "./pages/user/Performance";
import ExitSubmit from "./pages/user/ExitSubmit";
import ExitChecklist from "./pages/user/ExitChecklist";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import Approvals from "./pages/admin/Approvals";
import Clients from "./pages/admin/Clients";
import Assets from "./pages/admin/Assets";
import Employees from "./pages/admin/Employees";

// Admin - Configuration pages
import TimesheetConfig from "./pages/admin/config/Timesheets";
import TimesheetReports from "./pages/admin/config/TimesheetReports";
import OrgChartConfig from "./pages/admin/config/OrgChartConfig";
import PerformanceConfig from "./pages/admin/config/PerformanceConfig";
import ExitWorkflowConfig from "./pages/admin/config/ExitWorkflowConfig";
import PeopleConfig from "./pages/admin/config/PeopleConfig";

function NotFound() {
  return <div className="p-6">Not Found</div>;
}

export default function App() {
  return (
    <Routes>
      {/* Default redirect to user dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/logout" element={<AdminLogout />} />

      {/* User area (nested under layout) */}
      <Route element={<UserLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/timesheets/week" element={<TimesheetWeek />} />
        <Route path="/timesheets/history" element={<TimesheetHistory />} />
        <Route path="/timesheets/add-log" element={<AddWorkLog />} />
        <Route path="/org-chart" element={<OrgChart />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/exit/submit" element={<ExitSubmit />} />
        <Route path="/exit/checklist" element={<ExitChecklist />} />
      </Route>

      {/* Admin area (nested under layout) */}
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/employees" element={<Employees />} />
        <Route path="/admin/approvals" element={<Approvals />} />
        <Route path="/admin/clients" element={<Clients />} />
        <Route path="/admin/assets" element={<Assets />} />
        <Route path="/admin/config/timesheets" element={<TimesheetConfig />} />
        <Route path="/admin/reports/timesheets" element={<TimesheetReports />} />
        <Route path="/admin/config/org" element={<OrgChartConfig />} />
        <Route path="/admin/config/performance" element={<PerformanceConfig />} />
        <Route path="/admin/config/exit" element={<ExitWorkflowConfig />} />
        <Route path="/admin/config/people" element={<PeopleConfig />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
