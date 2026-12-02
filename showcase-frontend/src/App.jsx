import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import MainLayout from "./layout/MainLayout";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/admin/Home";
import Users from "./pages/admin/Users";
import Contacts from "./pages/admin/ContactMessages";
import DashboardLayout from "./layout/DashboardLayout";
import DashboardHome from "./pages/dashboard/DashboardHome";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./middleware/ProtectedRoute";
import AdminRoute from "./middleware/AdminRoute";

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        {/* Public site */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* User dashboard */}
        <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
        </Route>
        </Route>

        {/* Admin panel */}
        <Route element={<AdminRoute/>}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
