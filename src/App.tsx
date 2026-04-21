import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import CreateAccount from './pages/CreateAccount';
import ResetPassword from './pages/ResetPassword';
import FirstTimeUserNoPolicy from './pages/FirstTimeUserNoPolicy';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-with-nric-fin" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/create-account-with-nric-1-1" element={<CreateAccount />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/login-with-nric-fin-1-4-reset-password" element={<ResetPassword />} />
        <Route path="/first-time-user-no-policy" element={<FirstTimeUserNoPolicy />} />
        <Route path="/dashboard" element={<FirstTimeUserNoPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}
