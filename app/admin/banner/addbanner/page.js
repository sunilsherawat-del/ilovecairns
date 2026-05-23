"use client";
import axios from 'axios'
import React, { useEffect, useState,useRef } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
    const [toogle, setToggle] = useState(false);
    
        const handleToggle = () => {
            setToggle((prev) => !prev);
        };
    const [bannertitle, setBannerTitle] = useState();
    const [bannerImage, setBannerImage] = useState(null);
    const [bannerdescription, setBannerDescription] = useState();
    const [pages, setPages] = useState([]); // for dropdown
    const [selectedPageId, setSelectedPageId] = useState(''); 
    const imageInputRef = useRef();
     // Fetch all pages when component mounts
    useEffect(() => {
        const fetchPages = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    "admin/all-page",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                // Assuming response.data contains array of pages
                setPages(response.data.data || []);
            } catch (error) {
                toast.error("Failed to fetch pages");
            }
        };
        fetchPages();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
if (!bannerImage) {
        toast.error("Please select banner image");
        return;
    }
        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("banner_title", bannertitle);
            formData.append("banner_description", bannerdescription);
            formData.append("banner_image", bannerImage);
            formData.append("page_id", selectedPageId);
            const response = await axios.post(
            "admin/add-banner",
            formData,
            {
                headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
                },
            }
            );

            toast.success(response.data.message);

            setBannerTitle('');
            setBannerDescription('');
            setBannerImage(null);
            setSelectedPageId('');
            if (imageInputRef.current) imageInputRef.current.value = "";
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    return (

        <div className="container-scroller">
            {/* partial:../../partials/_navbar.html */}
            <Header handleToggle={handleToggle} />
            {/* partial */}
            <div className="container-fluid page-body-wrapper">
                {/* partial:../../partials/_sidebar.html */}
                <Navigation toogle={toogle} />

                <div className="main-panel">
                    <main>
                       

                        <div className="container-fluid mt-4">
                            <div className="row">

                                <div className="card card_main shadow-sm border-0 ">

                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">Add New Banner</h5>

                                        <Link href="/admin/banner/allbanner">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All banner
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">
                                                        {/* Page Dropdown */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Select Page</label><br />
                                                            <select
                                                                className="form-control"
                                                                value={selectedPageId}
                                                                onChange={(e) => setSelectedPageId(e.target.value)}
                                                            >
                                                                <option value="">== Select Page ==</option>
                                                                {pages.map((page) => (
                                                                    <option key={page.page_id} value={page.page_id}>
                                                                        {page.page_title || page.page_name || `Page ${page.page_id}`}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>

                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Banner Title</label><br />
                                                            <input type="text" name="banner_image" className='form-control' placeholder='Enter Banner Title' value={bannertitle} onChange={(e) => setBannerTitle(e.target.value)} />
                                                        </div>

                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">image</label><br />
                                                                <input
                                                                    type="file"
                                                                    className='form-control'
                                                                     ref={imageInputRef}
                                                                    onChange={(e) => setBannerImage(e.target.files[0])}
                                                                />
                                                        </div>



                                                        <div className="col-md-12 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Banner Description</label><br />
                                                            <textarea
                                                                className="form-control"
                                                                placeholder="Enter Banner Description"
                                                                value={bannerdescription}
                                                                onChange={(e) => setBannerDescription(e.target.value)}
                                                                style={{ height: "150px", width: "100%" }}
                                                            ></textarea>
                                                        </div>


                                                    </div>
                                                </div>

                                                
                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Banner</button>

                                                </div>
                                            </form>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>


                    </main>
                </div>
            </div>
        </div>
    )
}

export default page
