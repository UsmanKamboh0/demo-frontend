import './App.css'
import './index.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLayout from "../src/layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import UserDashboard from "./pages/user/Dashboard";
import LoanManagement from './pages/admin/LoanManagement';
import ProtectedRoute from './component/ProtectedRoute';
import UserLayout from './layouts/UserLayout';
import TrackRepayment from './pages/admin/TrackRepayment';
import UserManagement from './pages/admin/UserManagement';
import Settings from './pages/admin/Settings';
import UserSettings from './pages/user/UserSettings';
import LinkAccounts from './pages/user/LinkAccounts';
import Loans from './pages/user/Loans';
import RepaymentHistory from './pages/user/RepaymentHistory';
import HelpCenter from './pages/user/HelpCenter';
   
function App() {
  return (
    <BrowserRouter>
    <Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/unauthorized" element={<p>Unauthorized Access</p>} />

  {/* Admin Routes */}
  <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
    <Route path="/" element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="loansmanagement" element={<LoanManagement />} />
      <Route path="usermanagement" element={<UserManagement />} />
      <Route path="trackrepayment" element={<TrackRepayment />} />
      <Route path="adminsettings" element={<Settings />} />

    </Route>
  </Route>


  {/* User Routes */}
  <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
    <Route path="/user" element={<UserLayout />}>
      <Route index element={<UserDashboard />} />
      <Route path="usersettings" element={<UserSettings />} />
      <Route path="link-accounts" element={<LinkAccounts />} />
      <Route path="loans" element={<Loans />} />
      <Route path="repayment-history" element={<RepaymentHistory />} />
      <Route path="help-center" element={<HelpCenter />} />

    </Route>
  </Route>

  {/* Fallback */}
  <Route path="*" element={<Navigate to="/" />} />
</Routes>

    </BrowserRouter>
  );
}

export default App;
