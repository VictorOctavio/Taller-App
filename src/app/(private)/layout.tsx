'use client'

import React from 'react';
import "../../assets/scss/style.scss";
import Sidebar from '../../layouts/Sidebar';

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Sidebar toggle functionality
  const toggleSidebarHide = () => {
    const sidebar = document.querySelector(".pc-sidebar");
    if (sidebar) {
      sidebar.classList.toggle("pc-sidebar-hide");
    }
  };

  const toggleMobileSidebarHide = () => {
    const sidebar = document.querySelector(".pc-sidebar") as HTMLElement | null;

    if (sidebar) {
      sidebar.classList.toggle("mob-sidebar-active");
    }

    const newElement = document.createElement('div');
    newElement.className = 'pc-menu-overlay';

    const navbarWrapper = document.querySelector('.navbar-wrapper') as Element | null;
    if (navbarWrapper) {
      navbarWrapper.insertAdjacentElement('afterend', newElement);
    }

    // Close sidebar when overlay is clicked
    newElement.addEventListener('click', function () {
      if (sidebar) {
        sidebar.classList.remove("mob-sidebar-active");
        newElement.remove();
      }
    });
  };

  return (
    <div className="pc-sidebar-enabled">
      {/* Sidebar */}
      <nav className="pc-sidebar">
        <div className="navbar-wrapper">
          <div className="m-header">
            <a href="/dashboard" className="b-brand text-primary">
              <span className="badge bg-brand-color-2 rounded-pill ms-1 theme-version">
                Taller App v1.0
              </span>
            </a>
          </div>
          <div className="navbar-content">
            <ul className="pc-navbar">
              <Sidebar />
            </ul>
          </div>
        </div>
      </nav>

      {/* Topbar */}
      <header className="pc-header">
        <div className="header-wrapper">
          <div className="me-auto pc-mob-drp">
            <ul className="list-unstyled">
              <li className="pc-h-item pc-sidebar-collapse">
                <button 
                  className="pc-head-link ms-0" 
                  onClick={toggleSidebarHide}
                  style={{ border: 'none', background: 'none' }}
                >
                  <i className="ti ti-menu-2"></i>
                </button>
              </li>
            </ul>
          </div>
          <div className="ms-auto">
            <ul className="list-unstyled">
              <li className="dropdown pc-h-item">
                <a href="#" className="pc-head-link dropdown-toggle arrow-none me-0">
                  <i className="ti ti-user"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pc-container">
        <div className="pc-content">
          {children}
        </div>
      </div>
    </div>
  );
} 