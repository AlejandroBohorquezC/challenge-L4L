import { Route, Routes } from "react-router";
import { useAuth } from "./auth/useAuth";

import ProtectedRoute from "./routes/protectedRoute";
import { Login } from "./login";
import { Home } from "./home";
import "./App.css";

export default function App() {
  const { isLoggedIn } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute isAllowed={isLoggedIn}>
            <Home />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
