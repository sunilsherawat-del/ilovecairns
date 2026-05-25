'use client';
import React from 'react'
import Link from "next/link";
import { usePathname } from 'next/navigation';
function Navigation() {
    
    const pathname = usePathname()
    const isBlogDetailPage =
    pathname.split("/").length === 3 &&
    pathname.startsWith("/blog/");

    const menuItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },,
        { name: "Business", path: "/business" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" }
    ];
    return (
        <>
            <header className={`header ${isBlogDetailPage ? "" : "header-overlay"}`}>
                <nav className="navbar navbar-expand-lg p-0">
                    <div className="container justify-content-between align-items-center">
                        <a className="navbar-brand" href="/" style={{ color: '#000' }}>Logo</a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="offcanvas offcanvas-lg offcanvas-start" tabIndex={-1} id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
                            <div className="offcanvas-header justify-content-end">
                                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
                            </div>
                            <div className="offcanvas-body pt-0 justify-content-center">
                                <div className="menu-wrap">
                                    <ul className="navbar-nav menu m-auto justify-content-center">
                                        {menuItems.map((item, i) => (
                                            <li key={i} className="nav-item">
                                                <Link
                                                    href={item.path}
                                                    className={`nav-link ${pathname === item.path ? "active" : ""}`}
                                                >
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="menu-bg"></div>
                                </div>
                            </div>
                        </div>
                        <a href="/signup" className="btn btn-theme contact_btn rounded-2 btn-sm"><i className="bi bi-box-arrow-in-left"></i> Sing Up</a>
                    </div>
                </nav>
            </header >
        </>
    )
}

export default Navigation
