"use client";
import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
function page() {
    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [allprofession, setAllProfession] = useState([])
    const [loading, setLoading] = useState(true);


    const profesionlist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('http://localhost:3000/api/admin/all-profession', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllProfession(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Profession Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Profession");
            setLoading(false);
        }
    }

    useEffect(() => {
        profesionlist();
    }, []);
    const handledelete = async (profession_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `http://localhost:3000/api/admin/delete-profession/${profession_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllProfession(prev => prev.filter(banner => banner.blog_id !== profession_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Profession");
        }
    }

    const handlePopularToggle = async (profession_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newStatus = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `http://localhost:3000/api/admin/home-profession/${profession_id}`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllProfession(prev =>
                prev.map(Profession =>
                    Profession.profession_id === profession_id
                        ? { ...Profession, status: newStatus }
                        : Profession
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

    const [pageName, setPageName] = useState("");
    useEffect(() => {
        const fetchPage = async () => {
            try {
                const response = await axios.get("http://localhost:3000/api/front/page-detail/5");
                setPageName(response.data.data.page_name);


            } catch (error) {
                console.log("Error====>", error);
            }
        };

        fetchPage();
    }, []);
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
                        <div
                            className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom"
                        >
                            <h1 className="h2 text-white">Dashboard</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="row">

                                <div className="card card_main shadow-sm border-0 ">

                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">All Profession</h5>

                                        <Link href="/admin/profession/addprofession">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Profession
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
                                                            <th>Name</th>
                                                            <th>URL</th>
                                                            <th>Meta Title</th>
                                                            <th>{pageName} Manage</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allprofession.map((profession, index) => (
                                                            <tr key={profession.profession_id}>
                                                                <td>{index + 1}</td>

                                                                <td>
                                                                    {profession.profession_image ? (
                                                                        <img
                                                                            src={profession.profession_image ? `http://localhost:3000/image/profession/${profession.profession_image}` : '/placeholder.png'}
                                                                            alt={profession.profession_name}
                                                                            style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{profession.profession_name}</td>
                                                                <td className="fw-semibold">{profession.profession_url}</td>
                                                                <td className="fw-semibold">{profession.profession_meta_title}</td>
                                                                <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={profession.status === 1}
                                                                            onChange={() => handlePopularToggle(profession.profession_id, profession.status)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/profession/editprofession/${profession.profession_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(profession.profession_id)}>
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
