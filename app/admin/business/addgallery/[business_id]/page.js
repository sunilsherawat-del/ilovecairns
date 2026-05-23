"use client";
import React, { useState, useRef } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header'
import Navigation from '../../../Navigation'
import '../../../assets/base.css'
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

     const {business_id} = useParams();
    const [toogle, setToggle] = useState(false);
        
            const handleToggle = () => {
                setToggle((prev) => !prev);
            };
    const [galleryImage, setGalleryImage] = useState(null);
    const categoryInputRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("business_gallery_image", galleryImage);
            formData.append("business_id", business_id);


            const response = await axios.post(
                `admin/add-gallery/${business_id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);
            setGalleryImage(null);
            if (categoryInputRef.current) categoryInputRef.current.value = "";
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

                                        <h5 className="mb-0 fw-bold">Add New Gallery</h5>

                                        <Link href={`/admin/business/allgallery/${business_id}`}>
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Gallery
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">
                                                    
                                                        {/* Blog Banner Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="business_gallery_image"
                                                                className='form-control'
                                                                ref={categoryInputRef}
                                                                onChange={(e) => setGalleryImage(e.target.files[0])}
                                                            />
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">
                                                    <button type="submit" className="btn btn-success mt-3">Add Gallery</button>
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
