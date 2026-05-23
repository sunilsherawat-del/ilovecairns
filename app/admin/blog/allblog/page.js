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
    const [allBlog, setAllblog] = useState([])
    const [loading, setLoading] = useState(true);


    const bannerlist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-blog', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllblog(response.data.data);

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
    const handledelete = async (blog_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-blog/${blog_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllblog(prev => prev.filter(banner => banner.blog_id !== blog_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete blog");
        }
    }
    const handlePopularToggle = async (blog_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newStatus = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `admin/popular-blog/${blog_id}`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllblog(prev =>
                prev.map(blog =>
                    blog.blog_id === blog_id
                        ? { ...blog, status: newStatus }
                        : blog
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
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

                                        <h5 className="mb-0 fw-bold">All Blog</h5>

                                        <Link href="/admin/blog/addblog">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Blog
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
                                                            <th>Popular</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allBlog.map((banner, index) => (
                                                            <tr key={banner.banner_id}>
                                                                <td>{index + 1}</td>

                                                                <td>
                                                                    {banner.banner_image ? (
                                                                        <img
                                                                            src={banner.cover_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/blog/cover/${banner.cover_image}` : '/placeholder.png'}
                                                                            alt={banner.blog_title}
                                                                            style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{banner.blog_title}</td>
                                                                <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={banner.status === 1}
                                                                            onChange={() => handlePopularToggle(banner.blog_id, banner.status)}
                                                                        />

                                                                    </div>
                                                                </td>

                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/blog/editblog/${banner.blog_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(banner.blog_id)}>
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
