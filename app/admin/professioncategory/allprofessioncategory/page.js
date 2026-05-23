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
    const [allprofessioncategory, setAllProfessionCategory] = useState([])
    const [loading, setLoading] = useState(true);


    const Categorylist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('http://localhost:3000/api/admin/all-profession-category', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllProfessionCategory(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Profession Category Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Profession Category");
            setLoading(false);
        }
    }

    useEffect(() => {
        Categorylist();
    }, []);
    const handledelete = async (profession_category_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `http://localhost:3000/api/admin/delete-profession-category/${profession_category_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllProfessionCategory(prev => prev.filter(banner => banner.profession_category_id !== profession_category_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Profession Category");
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

                                        <h5 className="mb-0 fw-bold">All Profession Category</h5>

                                        <Link href="/admin/professioncategory/addprofessioncategory">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Profession Category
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
                                                            <th>Url</th>
                                                            <th>Sequence</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allprofessioncategory.map((category, index) => (
                                                            <tr key={category.profession_category_id}>  
                                                                <td>{index + 1}</td>
                                                                
                                                                <td>
                                                                    {category.profession_category_image ? (
                                                                      <img
                                                                        src={category.profession_category_image ? `http://localhost:3000/image/profession/category/${category.profession_category_image}` : '/placeholder.png'}
                                                                        alt={category.profession_category_name}
                                                                        style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{category.profession_category_name}</td>
                                                                <td className="fw-semibold">{category.profession_category_url}</td>
                                                                <td className="fw-semibold">{category.sequence}</td>

                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/professioncategory/editprofessioncategory/${category.profession_category_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(category.profession_category_id)}>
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
