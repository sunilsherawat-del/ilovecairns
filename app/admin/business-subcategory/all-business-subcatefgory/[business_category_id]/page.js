"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header'
import Navigation from '../../../Navigation'
import '../../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';
import { useParams } from 'next/navigation';
function page() {
    const { axios } = useAxiosInstances();
    const { business_category_id } = useParams();
    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [allBusinessSubCategor, setAllBusinessSubCategory] = useState([])
    const [loading, setLoading] = useState(true);


    const Categorylist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get(`admin/all-business-subcategory/${business_category_id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllBusinessSubCategory(response.data.data || []);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Business Category Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Business SubCategory");
            setLoading(false);
        }
    }

    useEffect(() => {
        Categorylist();
    }, []);

    const handledelete = async (business_subcategory_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-business-subcategory/${business_subcategory_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllBusinessSubCategory(prev => prev.filter(banner => banner.business_subcategory_id !== business_subcategory_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete business subcategory");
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

                                        <h5 className="mb-0 fw-bold">All Business SubCategory</h5>

                                        <div className='d-flex gap-3'>
                                            <Link href={`/admin/businesscategory/allbusinesscategory`}>
                                                <button className="btn btn-info btn-lg px-3">
                                                    - All Business Category
                                                </button>
                                            </Link>
                                            <Link href={`/admin/business-subcategory/add-business-subcategory/${business_category_id}`}>
                                                <button className="btn btn-primary btn-lg px-3">
                                                    + Add New Business SubCategory
                                                </button>
                                            </Link>
                                        </div>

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

                                                        {allBusinessSubCategor.map((BusinessSubCategor, index) => (
                                                            <tr key={BusinessSubCategor.business_subcategory_id}>
                                                                <td>{index + 1}</td>

                                                                <td>
                                                                    {BusinessSubCategor.business_subcategory_image ? (
                                                                        <img
                                                                            src={BusinessSubCategor.business_subcategory_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/business/subcategory/${BusinessSubCategor.business_subcategory_image}` : '/placeholder.png'}
                                                                            alt={BusinessSubCategor.business_subcategory_name}
                                                                            style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{BusinessSubCategor.business_subcategory_name}</td>
                                                                <td className="fw-semibold">{BusinessSubCategor.business_subcategory_url}</td>
                                                                <td className="fw-semibold">{BusinessSubCategor.sequence}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business-subcategory/edit-business-subcategory/${BusinessSubCategor.business_subcategory_id}/${business_category_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(BusinessSubCategor.business_subcategory_id)}>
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
