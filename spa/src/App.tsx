import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Catalog from './pages/Catalog';
import BookDetail from './pages/BookDetail';
import Coworking from './pages/Coworking';
import Cafeteria from './pages/Cafeteria';
import Profile from './pages/Profile';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar from './components/NavBar';

export default function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/catalogo" element={<Catalog />} />
        <Route path="/libro/:id" element={<BookDetail />} />
        <Route path="/coworking" element={<Coworking />} />
        <Route path="/cafeteria" element={<Cafeteria />} />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}


