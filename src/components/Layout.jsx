import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from './Nav';

function Layout({ onSearch }) {
  return (
    <div className="layout">
      <Nav onSearch={onSearch} />
      <main className="main">
        <Outlet />
      </main>
      <footer>
        <p>&copy; 2026 Movie Search. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;