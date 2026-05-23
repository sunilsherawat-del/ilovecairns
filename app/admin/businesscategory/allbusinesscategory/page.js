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
    const [allprofessioncategory, setAllProfessionCategory] = useState([])
    const [loading, setLoading] = useState(true);


    const Categorylist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-business-category', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllProfessionCategory(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Business Category Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Business Category");
            setLoading(false);
        }
    }

    useEffect(() => {
        Categorylist();
    }, []);
    const handledelete = async (business_category_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-business-category/${business_category_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllProfessionCategory(prev => prev.filter(banner => banner.business_category_id !== business_category_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete Profession Category");
        }
    }


    const handletopToggle = async (business_category_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newStatus = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `admin/home-business-category/${business_category_id}`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllProfessionCategory(prev =>
                prev.map(business =>
                    business.business_category_id === business_category_id
                        ? { ...business, status: newStatus }
                        : business
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

     const handletopProfessionToggle = async (business_category_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newStatus = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `admin/home-business-profession/${business_category_id}`,
                { profession_caregory: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllProfessionCategory(prev =>
                prev.map(business =>
                    business.business_category_id === business_category_id
                        ? { ...business, profession_caregory: newStatus }
                        : business
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update  profession status");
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

                                        <h5 className="mb-0 fw-bold">All Business Category</h5>

                                        <Link href="/admin/businesscategory/addbusinesscategory">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Business Category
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
                                                            <th>Manage Tab</th>
                                                            <th>Manage profession Tab</th>
                                                            <th style={{ width: "200px" }}>Manage</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allprofessioncategory.map((category, index) => (
                                                            <tr key={category.business_category_id}>  
                                                                <td>{index + 1}</td>
                                                                
                                                                <td>
                                                                    {category.business_category_image ? (
                                                                      <img
                                                                        src={category.business_category_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/business/category/${category.business_category_image}` : '/placeholder.png'}
                                                                        alt={category.business_category_name}
                                                                        style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{category.business_category_name}</td>
                                                                <td className="fw-semibold">{category.business_category_url}</td>
                                                                <td className="fw-semibold">{category.sequence}</td>
                                                                <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={category.status === 1}
                                                                            onChange={() => handletopToggle(category.business_category_id, category.status)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                 <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={category.profession_caregory === 1}
                                                                            onChange={() => handletopProfessionToggle(category.business_category_id, category.profession_caregory)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                 <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business-subcategory/all-business-subcatefgory/${category.business_category_id}`}
                                                                            className="btn btn-sm btn-edit btn-info"
                                                                        >
                                                                            Sub Category
                                                                        </Link>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/businesscategory/editbusinesscategory/${category.business_category_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(category.business_category_id)}>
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
