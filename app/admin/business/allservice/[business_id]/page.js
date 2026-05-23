"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header'
import Navigation from '../../../Navigation'
import '../../../assets/base.css'
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

    const { business_id } = useParams();
    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [allservice, setAllService] = useState([])
    const [loading, setLoading] = useState(true);


    const Servicelist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get(`admin/all-service/${business_id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllService(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Gallery Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Gallery");
            setLoading(false);
        }
    }

    useEffect(() => {
        Servicelist();
    }, []);
    const handledelete = async (business_service_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-service/${business_service_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllService(prev => prev.filter(banner => banner.business_service_id !== business_service_id));
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete service.");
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

                                        <h5 className="mb-0 fw-bold">All Service</h5>

                                        <div className='d-flex gap-3'>
                                            <Link href={`/admin/business/allbusiness`}>
                                                <button className="btn btn-info btn-lg px-3">
                                                    - All Business
                                                </button>
                                            </Link>
                                            <Link href={`/admin/business/addservice/${business_id}`}>
                                                <button className="btn btn-primary btn-lg px-3">
                                                    + Add New Service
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
                                                            <th>Name</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allservice.map((service, index) => (
                                                            <tr key={service.business_service_id}>
                                                                <td>{index + 1}</td>
                                                                <td className="fw-semibold">{service.business_service}</td>

                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business/editservice/${service.business_service_id}/${business_id}`}
                                                                            className="btn btn-sm btn-edit"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(service.business_service_id)}>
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
