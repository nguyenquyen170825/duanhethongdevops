import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/auth/Register/Register';
import Login from './pages/auth/Login/Login';
import UserLayout from './layouts/UserLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import Projects from './pages/Projects/Projects';

import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* Protected Routes using UserLayout */}
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          {/* Add other dashboard routes here later, e.g. /projects, /pipelines */}
          
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
