"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../Header'
import Navigation from '../Navigation'
import '../assets/base.css'
import useAxiosInstances from '@/config/axios.config';
import Link from 'next/link';
function page() {
    const { axios } = useAxiosInstances();
    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [allcontact, setAllContact] = useState([])
    const [loading, setLoading] = useState(true);


    const pagelist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            console.log("TOKEN:", token);
            const response = await axios.get('admin/all-user', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllContact(response.data.data);

            setLoading(false);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fatch page");
            setLoading(false);

        }
    }

    useEffect(() => {
        pagelist();
    }, []);
    const formatDate = (dateString) => {
        const date = new Date(dateString);

        return date.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };
    return (
        <div className="container-scroller">
            {/* partial:../../partials/_navbar.html */}
            <Header handleToggle={handleToggle} /><ToastContainer position="top-right" autoClose={3000} />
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

                                        <h5 className="mb-0 fw-bold">All User</h5>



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
                                                            <th>Date</th>
                                                            <th>Name</th>
                                                            <th>Email</th>
                                                            <th>subscription Plan</th>
                                                            <th>subscription Price</th>
                                                            <th>Payment Status</th>
                                                            <th style={{ width: "200px" }}>Manage</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allcontact.map((contact, index) => (
                                                            <tr key={page.page_id}>
                                                                <td>{index + 1}</td>
                                                                <td className="fw-semibold">{formatDate(contact.created_at)}</td>
                                                                <td className="fw-semibold">{contact.name}</td>
                                                                <td>{contact.email}</td>
                                                                <td>{contact.subscription_plan}</td>
                                                                <td>${contact.subscription_plan_price / 100}</td>
                                                                <td>{contact.payment_status}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/user/subscription/${contact.user_id}`}
                                                                            className="btn btn-sm btn-edit btn-info"
                                                                        >
                                                                            Business
                                                                        </Link>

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
