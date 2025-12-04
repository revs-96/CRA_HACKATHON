import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { RequireAuth } from './components/auth/RequireAuth';
import { AppLayout } from './components/layout/AppLayout';
import { Toaster } from './components/ui/toaster';
import routes from './routes';
import { AIChatWidget } from './components/ai/AIChatWidget';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster />
        <RequireAuth whiteList={['/login', '/404']}>
          <Routes>
            <Route element={<AppLayout />}>
              {routes
                .filter((route) => route.path !== '/login' && route.path !== '*')
                .map((route) => (
                  <Route key={route.path} path={route.path} element={route.element} />
                ))}
            </Route>
            {routes
              .filter((route) => route.path === '/login' || route.path === '*')
              .map((route) => (
                <Route key={route.path} path={route.path} element={route.element} />
              ))}
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
          <AIChatWidget />
        </RequireAuth>
      </AuthProvider>
    </Router>
  );
}

export default App;
