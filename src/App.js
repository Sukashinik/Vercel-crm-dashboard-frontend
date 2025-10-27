import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import LandingPage from "./pages/LandingPage";
import RoleBasedDashboard from "./components/RoleBasedDashboard";
import CustomerList from "./pages/CustomerList";
import CustomerForm from "./pages/CustomerForm";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Calendar from "./pages/Calendar";
import Interactions from "./pages/Interactions";
import Analytics from "./pages/Analytics";
import Customers from "./pages/Customer";
import UserManagement from "./pages/admin/UserManagement";
import SystemSettings from "./pages/admin/SystemSettings";
import Security from "./pages/admin/Security";
import DatabaseAdmin from "./pages/admin/Database";
import UserProfile from "./pages/UserProfile";
import Messages from "./pages/Messages";
import UserSettings from "./pages/UserSettings";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />
          {/* Role-based Dashboard */}
          <Route path="/dashboard" element={<RoleBasedDashboard />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/customers-old" element={<Customers/>} />
          <Route path="/interactions" element={<Interactions/>} />
          <Route path="/analytics" element={<Analytics/>}/>
          
          {/* User Profile Routes */}
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/settings" element={<UserSettings />} />
          
          {/* Admin Routes */}
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/settings" element={<SystemSettings />} />
          <Route path="/admin/security" element={<Security />} />
          <Route path="/admin/database" element={<DatabaseAdmin />} />
          
          {/* Auth Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Customer Management */}
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customers/new" element={<CustomerForm />} />
          <Route path="/customers/:id" element={<CustomerForm />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
