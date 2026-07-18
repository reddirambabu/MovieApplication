import { Outlet } from 'react-router-dom';

import Footer from '../../components/layout/Footer/Footer';
import Navbar from '../../components/layout/Navbar/Navbar';

import './MainLayout.css';

const MainLayout = () => (
  <div className="main-layout">
    <Navbar />

    <main className="main-layout__content">
      <Outlet />
    </main>

    <Footer />
  </div>
);

export default MainLayout;
