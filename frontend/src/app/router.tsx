import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { App } from '@/app/App';
import { RegistrationPage } from '@/pages/registration';
import { RegisterDetailsPage } from '@/pages/register-details';
import { LoginPage } from '@/pages/login';
import { DashboardPage } from '@/pages/dashboard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <RegistrationPage /> },
      { path: 'register/details', element: <RegisterDetailsPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'dashboard', element: <DashboardPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
