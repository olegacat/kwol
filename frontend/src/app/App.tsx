import { Outlet } from 'react-router-dom';
import { Header } from '@/widgets/Header';
import './App.css';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
