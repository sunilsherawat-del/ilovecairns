"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../../Header';
import Navigation from '../../../../Navigation';
import '../../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';


function page() {
        const { axios } = useAxiosInstances();

    const [toogle, setToggle] = useState(false);
        
            const handleToggle = () => {
                setToggle((prev) => !prev);
            };
    const [galleryImage, setGalleryImage] = useState(null);
    const [existingGalleryImage, setExistingGalleryImage] = useState("");
    const { business_gallery_id ,business_id} = useParams();



    // Fetch banner details by ID
    useEffect(() => {
        const fetchgallery = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-gallery/${business_gallery_id}/${business_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setExistingGalleryImage(data.business_gallery_image);

            } catch (error) {
                toast.error("Failed to fetch Amenities details");
            }
        };

        if (business_gallery_id) fetchgallery();
    }, [business_gallery_id]); 

    const handleGalleryImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setGalleryImage(e.target.files[0]);
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();

            if (galleryImage) {
                formData.append("business_gallery_image", galleryImage);
            }

            const response = await axios.post(
                `admin/update-gallery/${business_gallery_id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            toast.success(response.data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update business gallery");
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
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <h1 className="h2 text-white">Edit Gallery</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Gallery</h5>
                                        <Link href={`/admin/business/allgallery/${business_id}`}>
                                            <button className="btn btn-primary btn-lg px-3">- All Gallery</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>


                                           

                                            {/* Blog Banner Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="business_gallery_image"
                                                    onChange={handleGalleryImageChange}
                                                    accept="image/*"
                                                />
                                                {existingGalleryImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/gallery/${existingGalleryImage}`}
                                                            alt="Business Gallery Image"
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>


                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Gallery</button>

                                            </div>
                                        </form>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default page;