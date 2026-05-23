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
    const [allamenities, setAllAmenities] = useState([])
       const [loading, setLoading] = useState(true);


    const Amenitieslist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get(`admin/all-amenities`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllAmenities(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Amenities Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Amenities");
            setLoading(false);
        }
    }

    useEffect(() => {
        Amenitieslist();
    }, []);
    const handledelete = async (amenities_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-amenities/${amenities_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllAmenities(prev => prev.filter(banner => banner.amenities_id !== amenities_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete amenities.");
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

                                        <h5 className="mb-0 fw-bold">All Amenities</h5>

                                        <div className='d-flex gap-3'>

                                            <Link href={`/admin/amenities/addamenities/`}>
                                                <button className="btn btn-primary btn-lg px-3">
                                                    + Add New Amenities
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
                                                            <th>Sequence</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allamenities.map((amenities, index) => (
                                                            <tr key={amenities.amenities_id}>
                                                                <td>{index + 1}</td>

                                                                <td>
                                                                    {amenities.amenities_image ? (
                                                                        <img
                                                                            src={amenities.amenities_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/business/amenities/${amenities.amenities_image}` : '/placeholder.png'}
                                                                            alt={amenities.amenities_image}
                                                                            style={{ width: "100px", height: "auto", borderRadius: "4px" }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{amenities.amenities_name}</td>
                                                                <td className="fw-semibold">{amenities.sequence}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/amenities/editamenities/${amenities.amenities_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(amenities.amenities_id)}>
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
