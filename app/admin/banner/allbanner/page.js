"use client";
import React, { useEffect, useState } from 'react';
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
    const [allBanner, setAllbanner] = useState([])
    const [loading, setLoading] = useState(true);


    const bannerlist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-banner', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllbanner(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Banner Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Banner");
            setLoading(false);
        }
    }

    useEffect(() => {
        bannerlist();
    }, []);
    const handledelete = async (banner_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-banner/${banner_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllbanner(prev => prev.filter(banner => banner.banner_id !== banner_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete banner");
        }
    }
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

                                        <h5 className="mb-0 fw-bold">All Banner</h5>

                                        <Link href="/admin/banner/addbanner">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Banner
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">

                                        {loading ? (
                                            <div className="text-center p-4">
                                                <div className="spinner-border text-primary"></div>
                                                <p className="mt-2">Loading...</p>
                                            </div>
                                        ) : (

                                            <div className="table-responsive">

                                                <table className="table table-hover align-middle text-center">

                                                    <thead className="table-dark">
                                                        <tr>
                                                            <th style={{ width: "80px" }}>S No.</th>
                                                            <th>Image</th>
                                                            <th>Title</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allBanner.map((banner, index) => (
                                                            <tr key={banner.banner_id}>
                                                                <td>{index + 1}</td>
                                                                
                                                                <td>
                                                                    {banner.banner_image ? (
                                                                       <img
                                                                        src={`${process.env.NEXT_PUBLIC_API_URL}/image/banner/${banner.banner_image}`}
                                                                        alt={banner.banner_title}
                                                                        style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{banner.banner_title}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/banner/editbanner/${banner.banner_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(banner.banner_id)}>
                                                                            Delete
                                                                        </button>

                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}

                                                    </tbody>

                                                </table>

                                            </div>

                                        )}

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
