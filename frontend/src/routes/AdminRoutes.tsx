import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../components/layout/adminLayout/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Interviews from "../pages/admin/Interviews";
import Analytics from "../pages/admin/Analytics";
import Reports from "../pages/admin/Reports";
import Settings from "../pages/admin/Settings";
import QuestionGenerator from "../pages/admin/QuestionGenerate";

const AdminRoutes = () => {
  return (
    <div>
      <Routes>
       
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="generate" element={<QuestionGenerator />} />
          <Route path="interviews" element={<Interviews />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AdminRoutes;
