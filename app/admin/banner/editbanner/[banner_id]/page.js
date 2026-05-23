"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header';
import Navigation from '../../../Navigation';
import '../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
    const [toogle, setToggle] = useState(false);
    
        const handleToggle = () => {
            setToggle((prev) => !prev);
        };
    const [bannerTitle, setBannerTitle] = useState("");
    const [bannerDescription, setBannerDescription] = useState("");
    const [bannerImage, setBannerImage] = useState(null); // for new upload
    const [existingImage, setExistingImage] = useState(""); // existing image preview
    const [pages, setPages] = useState([]);
    const [selectedPageId, setSelectedPageId] = useState(""); // selected page

    const { banner_id } = useParams();

    // Fetch all pages for dropdown
    useEffect(() => {
        const fetchPages = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get("admin/all-page", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setPages(response.data.data || []);
            } catch (error) {
                toast.error("Failed to fetch pages");
            }
        };
        fetchPages();
    }, []);

    // Fetch banner details by ID
    useEffect(() => {
        const fetchBanner = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-banner/${banner_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setBannerTitle(data.banner_title);
                setBannerDescription(data.banner_description);
                setExistingImage(data.banner_image);
                setSelectedPageId(data.page_id); // default selected page

            } catch (error) {
                toast.error("Failed to fetch banner details");
            }
        };

        if (banner_id) fetchBanner();
    }, [banner_id]);

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setBannerImage(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedPageId) {
            toast.error("Please select a page");
            return;
        }

        try {
            const token = sessionStorage.getItem("token");

           const formData = new FormData();
            formData.append("banner_title", bannerTitle);
            formData.append("banner_description", bannerDescription);
            formData.append("page_id", selectedPageId);
            if (bannerImage) formData.append("banner_image", bannerImage);

            const response = await axios.post(
            `admin/update-banner/${banner_id}`,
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
            toast.error(error.response?.data?.message || "Failed to update banner");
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
                            <h1 className="h2 text-white">Edit Banner</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Banner</h5>
                                        <Link href="/admin/banner/allbanner">
                                            <button className="btn btn-primary btn-lg px-3">- All Banners</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Select Page</label>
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

                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Banner Title</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={bannerTitle}
                                                    onChange={(e) => setBannerTitle(e.target.value)}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Banner Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="banner_image"
                                                    onChange={handleImageChange}
                                                    accept="image/*"
                                                />
                                                {existingImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/banner/${existingImage}`}
                                                            alt={bannerTitle}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="col-md-12 mb-3">
                                                <label className="form-label">Banner Description</label>
                                                <textarea
                                                    className="form-control"
                                                    rows="4"
                                                    value={bannerDescription}
                                                    onChange={(e) => setBannerDescription(e.target.value)}
                                                ></textarea>
                                            </div>

                                            <div className="col-md-12 text-center">

                                            <button type="submit" className="btn btn-success mt-3">Update Banner</button>
                                            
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