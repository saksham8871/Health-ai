import "./App.css";
import { ThemeProvider } from "./components/theme-provider";
import { HomePage } from "./pages/HomePage";
import { Navigate, Routes, Route } from "react-router-dom";
import { ChatPage } from "./pages/ChatPage";
import SignIn from "./components/auth/SignIn";
import SignUp from "./components/auth/SignUp";
import { ProtectedRoute } from "./lib/ProtectedRoute";
import { ReportPage } from "./pages/ReportPage";

function App() {
  return (
    <div>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/signin" element={<SignIn />} />

          <Route path="/signup" element={<SignUp />} />

          <Route element={<ProtectedRoute />} >
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/reports" element={<ReportPage />} />
          </Route>
        </Routes>
      </ThemeProvider>
    </div>
  );
}

export default App;
