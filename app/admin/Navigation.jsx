"use client";
import Link from 'next/link';
import React, { useState } from 'react'
import { usePathname } from 'next/navigation';

function Navigation({ toogle = false }) {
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
            <Link className={`nav-link ${pathname === "/admin/dashboard" ? "active" : ""}`} href="/admin/dashboard">
              <span className="menu-title">Dashboard</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
            <Link className={`nav-link ${pathname === "/admin/page/allpage" ? "active" : ""}`} href="/admin/page/allpage">
              <span className="menu-title">Pages</span>
               <i className="mdi mdi-home menu-icon" />
            </Link>
            <Link className={`nav-link ${pathname === "/admin/banner/allbanner" ? "active" : ""}`} href="/admin/banner/allbanner">
              <span className="menu-title">Banner</span>
               <i className="mdi mdi-home menu-icon" />
            </Link>
            <Link className={`nav-link ${pathname === "/admin/blog/allblog" ? "active" : ""}`} href="/admin/blog/allblog">
              <span className="menu-title">Blog</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
            <Link className={`nav-link ${pathname === "/admin/faq/allfaq" ? "active" : ""}`} href="/admin/faq/allfaq">
              <span className="menu-title">Faq</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
            <Link className={`nav-link ${pathname === "/admin/businesscategory/allbusinesscategory" ? "active" : ""}`} href="/admin/businesscategory/allbusinesscategory">
              <span className="menu-title">Business Categor</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
            {/* <Link className={`nav-link ${pathname === "/admin/profession/allprofession" ? "active" : ""}`} href="/admin/profession/allprofession">
              <span className="menu-title">Profession</span>
              <i className="mdi mdi-home menu-icon" />
            </Link> */}
            <Link className={`nav-link ${pathname === "/admin/business/allbusiness" ? "active" : ""}`} href="/admin/business/allbusiness">
              <span className="menu-title">Business</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
            <Link className={`nav-link ${pathname === "/admin/registeruser" ? "active" : ""}`} href="/admin/registeruser">
              <span className="menu-title">User</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>

            <Link className={`nav-link ${pathname === "/admin/subscribe" ? "active" : ""}`} href="/admin/subscribe">
              <span className="menu-title">Subscribe</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>

            <Link className={`nav-link ${pathname === "/admin/event/allevent" ? "active" : ""}`} href="/admin/event/allevent">
              <span className="menu-title">Event</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>

            <Link className={`nav-link ${pathname === "/admin/amenities/allamenities" ? "active" : ""}`} href="/admin/amenities/allamenities">
              <span className="menu-title">Amenities</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>

            <Link className={`nav-link ${pathname === "/admin/contact" ? "active" : ""}`} href="/admin/contact">
              <span className="menu-title">Contact</span>
              <i className="mdi mdi-home menu-icon" />
            </Link>
            
          </li>

        </ul>

      </nav>

    </div>
  )
}

export default Navigation
