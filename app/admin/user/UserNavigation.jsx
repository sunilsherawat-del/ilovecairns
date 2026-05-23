"use client";
import Link from 'next/link';
import React, { useState } from 'react'
import { usePathname } from 'next/navigation';
import { useParams } from "next/navigation";

function Navigation({ toogle = false }) {
    const {id} = useParams();
  const pathname = usePathname();
  return (
    <div className='sideMenu'>
    
      <nav className={`sidebar sidebar-offcanvas ${
          toogle ? "toggle-nav-active" : ""
        }`} id="sidebar">
        <ul className="nav">
          <li className="nav-item nav-profile">
          </li>
          <li className="nav-item">
            <Link className={`nav-link ${pathname === `/admin/user/dashboard/${id}` ? "active" : ""}`} href={`/admin/user/dashboard/${id}`}>
              <span className="menu-title">Dashboard</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
          </li>

        </ul>

      </nav>

    </div>
  )
}

export default Navigation
