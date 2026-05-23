"use client";
import React, { useState } from "react";
import Header from '../../UserHeader'
import circle from '../../../assets/image/circle.svg';
import Link from "next/link"
import Navigation from '../../UserNavigation';
import '../../../assets/base.css';
import { useParams } from "next/navigation";


function page() {
        const {id} = useParams();
        
     const [toogle, setToggle] = useState(false);
    
      const handleToggle = () => {
        setToggle((prev) => !prev);
      };

      
    return (
        <div className="container-scroller">
            {/* partial:../../partials/_navbar.html */}
            {/* Header section  */}
            <Header  handleToggle={handleToggle} toogle={toogle}/>
            {/* partial */}
            <div className="container-fluid page-body-wrapper">
                {/* partial:../../partials/_sidebar.html */}
                 {/* Navbar section  */}
                <Navigation toogle={toogle}/>

                {/* partial */}
                <div className="main-panel">    
                    <div className="content-wrapper">
                        <div className="page-header">
                            <h3 className="page-title">
                                <span className="page-title-icon bg-gradient-primary text-white me-2">
                                    <i className="mdi mdi-home"></i>
                                </span> Dashboard
                            </h3>
                            <nav aria-label="breadcrumb">
                                <ul className="breadcrumb"> 
                                    <li className="breadcrumb-item active" aria-current="page">
                                        <span></span>Overview <i className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        <div className="row"> 
                            <div className="col-md-3 stretch-card grid-margin">
                                <div className="box card bg-gradient-info card-img-holder text-white">
                                    <Link href={`/admin/user/subscription/${id}`}>
                                        <div className="card-body">
                                            <img src={circle.src} className="card-img-absolute" alt="circle" />
                                            <h4 className="font-weight-normal mb-3">Business<i className="mdi mdi-chart-line mdi-24px float-end" />
                                            </h4>
                                        </div>
                                    </Link>
                                </div>
                            </div>

                        </div>

                    </div>
                    {/* content-wrapper ends */}
                    {/* partial:../../partials/_footer.html */}
                    <footer className="footer">
                        <div className="d-sm-flex justify-content-center justify-content-sm-between">
                            <span className="text-muted text-center text-sm-left d-block d-sm-inline-block">Copyright © 2023 <a href="https://ilovenorthernterritory.com.au/" target="_blank">ilovenorthernterritory</a>. All rights reserved.</span>
                            {/* <span className="float-none float-sm-right d-block mt-1 mt-sm-0 text-center">Hand-crafted &amp; made with <i className="mdi mdi-heart text-danger" /></span> */}
                        </div>
                    </footer>
                    {/* partial */}
                </div>
                {/* main-panel ends */}
            </div>
            {/* page-body-wrapper ends */}
        </div>

    )
}

export default page
