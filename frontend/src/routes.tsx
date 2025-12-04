import type { ReactNode } from 'react';
import Dashboard from './pages/Dashboard';
import Sites from './pages/sites/Sites';
import Visits from './pages/visits/Visits';
import RemoteMonitoring from './pages/remote-monitoring/RemoteMonitoring';
import DataVerification from './pages/data-verification/DataVerification';
import Queries from './pages/queries/Queries';
import Alerts from './pages/alerts/Alerts';
import Documents from './pages/documents/Documents';
import ProtocolDeviations from './pages/protocol-deviations/ProtocolDeviations';
import Communications from './pages/communications/Communications';
import Users from './pages/users/Users';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Dashboard',
    path: '/',
    element: <Dashboard />,
  },
  {
    name: 'Sites',
    path: '/sites',
    element: <Sites />,
  },
  {
    name: 'Visits',
    path: '/visits',
    element: <Visits />,
  },
  {
    name: 'Remote Monitoring',
    path: '/remote-monitoring',
    element: <RemoteMonitoring />,
  },
  {
    name: 'Data Verification',
    path: '/data-verification',
    element: <DataVerification />,
  },
  {
    name: 'Queries',
    path: '/queries',
    element: <Queries />,
  },
  {
    name: 'Alerts',
    path: '/alerts',
    element: <Alerts />,
  },
  {
    name: 'Documents',
    path: '/documents',
    element: <Documents />,
  },
  {
    name: 'Protocol Deviations',
    path: '/protocol-deviations',
    element: <ProtocolDeviations />,
  },
  {
    name: 'Communications',
    path: '/communications',
    element: <Communications />,
  },
  {
    name: 'Users',
    path: '/users',
    element: <Users />,
  },
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    visible: false,
  },
  {
    name: 'Not Found',
    path: '*',
    element: <NotFound />,
    visible: false,
  },
];

export default routes;