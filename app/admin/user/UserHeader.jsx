"use client";
import React, { useEffect, useState } from 'react';
import '../assets/base.css';
import '../assets/vendors/mdi/css/materialdesignicons.min.css';
import '../assets/vendors/ti-icons/css/themify-icons.css';
import '../assets/vendors/css/vendor.bundle.base.css';
import '../assets/vendors/font-awesome/css/font-awesome.min.css';

import { useRouter } from 'next/navigation';

function Header({ handleToggle }) {
    const [userName, setUserName] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const router = useRouter();
    const handleLogout = () => {
        try {
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("userId");
            sessionStorage.removeItem("userName");
          
            router.push("/singup");
        } catch (error) {
            console.log("Logout Error ===>", error);
        }
    }
   useEffect(() => {

    const userId = sessionStorage.getItem("userId");

    if (userId) {
        setIsLoggedIn(true);
    } else {
        setIsLoggedIn(false);
    }

    const name = sessionStorage.getItem("userName");

    if (name) {
        setUserName(name);
    }

}, []);
   if (!isLoggedIn) {
        return null;
    }

    return (
        <div>
            <nav className="navbar default-layout-navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row">
                <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-start">
                    <a className="navbar-brand brand-logo" ><img src="/image/logo.svg" alt="ILoveNT" /></a>
                    <a className="navbar-brand brand-logo-mini" ><img src="/image/logo-mini.svg" alt="ILoveNT" /></a>
                </div>
                <div className="navbar-menu-wrapper d-flex align-items-stretch">
                    <button
                        onClick={handleToggle}
                        className="navbar-toggler navbar-toggler align-self-center"
                        type="button"
                    >
                        <span className="mdi mdi-menu" />
                    </button>
                    <div className="search-field d-none d-md-block">
                    </div>
                    <ul className="navbar-nav navbar-nav-right">
                        <li className="nav-item nav-profile dropdown">
                            <a className="nav-link dropdown-toggle" id="profileDropdown" href="#" data-bs-toggle="dropdown" aria-expanded="false">
                                <div className="nav-profile-img">
                                    <img src="/image/header_image1.png" alt="image" />
                                    <span className="availability-status online" />
                                </div>
                                <div className="nav-profile-text">
                                    <p className="mb-1 text-black">{userName}</p>
                                </div>
                            </a>
                            <div className="dropdown-menu navbar-dropdown" aria-labelledby="profileDropdown">
                                {/* <a className="dropdown-item" href="#">
                                    <i className="mdi mdi-cached me-2 text-success" /> Activity Log </a> */}
                                <div className="dropdown-divider" />
                                <button
                                    className="dropdown-item"
                                    onClick={handleLogout}
                                    type="button"
                                >
                                    <i className="mdi mdi-logout me-2 text-primary" /> Signout
                                </button>
                            </div>
                        </li>
                     
                    </ul>
                    <button className="navbar-toggler navbar-toggler-right d-lg-none align-self-center" type="button" data-toggle="offcanvas">
                        <span className="mdi mdi-menu" />
                    </button>

                </div>
            </nav>


        </div>
    )
}

export default Header
