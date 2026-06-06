import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute    from './components/common/ProtectedRoute';
import Navbar            from './components/common/Navbar';
import Sidebar           from './components/common/Sidebar';

import LoginPage          from './pages/LoginPage';
import SignupPage         from './pages/SignupPage';
import ChangePasswordPage from './pages/ChangePasswordPage';

import AdminDashboard  from './pages/admin/AdminDashboard';
import UserManagement  from './pages/admin/UserManagement';
import StoreManagement from './pages/admin/StoreManagement';
import UserDetail      from './pages/admin/UserDetail';
import AddUser         from './pages/admin/AddUser';
import AddStore        from './pages/admin/AddStore';

import UserDashboard from './pages/user/UserDashboard';
import StoreList     from './pages/user/StoreList';

import OwnerDashboard from './pages/storeOwner/OwnerDashboard';

const AppLayout = ({ allowedRoles }) => (
  <ProtectedRoute allowedRoles={allowedRoles}>
    <Box display="flex">
      <Navbar />
      <Sidebar />
      <Box
  component="main"
  sx={{
    flexGrow: 1,
    p: 3,
    ml: '240px',
    bgcolor: 'background.default',
    minHeight: '100vh',
  }}
>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  </ProtectedRoute>
);

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login"  element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Change Password — any authenticated user */}
        <Route element={<AppLayout allowedRoles={['admin', 'user', 'store_owner']} />}>
          <Route path="/change-password" element={<ChangePasswordPage />} />
        </Route>

        {/* Admin */}
        <Route element={<AppLayout allowedRoles={['admin']} />}>
          <Route path="/admin/dashboard"  element={<AdminDashboard />} />
          <Route path="/admin/users"      element={<UserManagement />} />
          <Route path="/admin/users/add"  element={<AddUser />} />
          <Route path="/admin/users/:id"  element={<UserDetail />} />
          <Route path="/admin/stores"     element={<StoreManagement />} />
          <Route path="/admin/stores/add" element={<AddStore />} />
        </Route>

        {/* Normal User */}
        <Route element={<AppLayout allowedRoles={['user']} />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/stores"    element={<StoreList />} />
        </Route>

        {/* Store Owner */}
        <Route element={<AppLayout allowedRoles={['store_owner']} />}>
          <Route path="/owner/dashboard" element={<OwnerDashboard />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;