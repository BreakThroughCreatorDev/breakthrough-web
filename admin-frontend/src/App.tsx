import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import WorkEditPage from './pages/WorkEditPage';
import WorksListPage from './pages/WorksListPage';

export default function App() {
  const { email, checking } = useAuth();

  if (checking) return <div className="center-screen muted">Loading…</div>;
  if (!email) return <LoginPage />;

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/works" replace />} />
        <Route path="/works" element={<WorksListPage />} />
        <Route path="/works/new" element={<WorkEditPage />} />
        <Route path="/works/:id" element={<WorkEditPage />} />
        <Route path="*" element={<Navigate to="/works" replace />} />
      </Routes>
    </Layout>
  );
}
