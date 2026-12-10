import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Foods from "./pages/Foods";
import FoodDetails from "./pages/FoodDetails";
import ContentPage from "./pages/ContentPage";
import Consultation from "./pages/Consultation";

import UserDashboard from "./pages/dashboard/UserDashboard";
import AdviserDashboard from "./pages/dashboard/AdviserDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import AdminFoods from "./pages/dashboard/AdminFoods";
import AdminUsers from "./pages/dashboard/AdminUsers";
import Profile from "./pages/Profile";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/foods" element={<Foods />} />
          <Route path="/foods/:id" element={<FoodDetails />} />
          <Route path="/food-safety" element={<ContentPage slug="food-safety" />} />
          <Route path="/nutrition-guide" element={<ContentPage slug="nutrition-guide" />} />
          <Route path="/label-reading" element={<ContentPage slug="label-reading" />} />
          <Route path="/food-waste" element={<ContentPage slug="food-waste" />} />

          {/* Authenticated: any logged-in role */}
          <Route path="/consultation" element={<RoleRoute roles={["user"]}><Consultation /></RoleRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Role-specific dashboards */}
          <Route path="/user/dashboard" element={<RoleRoute roles={["user"]}><UserDashboard /></RoleRoute>} />
          <Route path="/adviser/dashboard" element={<RoleRoute roles={["adviser"]}><AdviserDashboard /></RoleRoute>} />
          <Route path="/admin/dashboard" element={<RoleRoute roles={["admin"]}><AdminDashboard /></RoleRoute>} />
          <Route path="/admin/foods" element={<RoleRoute roles={["admin"]}><AdminFoods /></RoleRoute>} />
          <Route path="/admin/users" element={<RoleRoute roles={["admin"]}><AdminUsers /></RoleRoute>} />

          {/* Fallback */}
          <Route
            path="*"
            element={
              <div className="max-w-lg mx-auto text-center py-24 px-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Page Not Found</h1>
                <p className="text-gray-500 mb-6">The page you are looking for does not exist.</p>
                <Link to="/" className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
