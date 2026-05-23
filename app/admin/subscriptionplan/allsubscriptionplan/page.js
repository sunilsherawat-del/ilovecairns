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
    const [allSubscriptionPlan, setAllSubscriptionPlan] = useState([])
    const [loading, setLoading] = useState(true);


    const subscriptionPlanlist = async () => {
        setLoading(true);
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-subscription-plan', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            
            setAllSubscriptionPlan(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Business Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Subscription Plan");
            setLoading(false);
        }
    }

    useEffect(() => {
        subscriptionPlanlist();
    }, []);
    const handledelete = async (subscriptionplan_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-subscription-plan/${subscriptionplan_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllSubscriptionPlan(prev => prev.filter(event => event.subscriptionplan_id !== subscriptionplan_id));
        } catch (error) {
            console.log("eroor===>",error);
            
            toast.error(error.response?.data?.message || "Failed to delete event");
        }
    }
    const handleenableToggle = async (subscriptionplan_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newStatus = currentStatus === 1 ? 0 : 1;

            const response = await axios.post(
                `admin/subscription-plan-toggle/${subscriptionplan_id}`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllSubscriptionPlan(prev =>
                prev.map(subscriptionPLAN =>
                    subscriptionPLAN.subscriptionplan_id === subscriptionplan_id
                        ? { ...subscriptionPLAN, status: newStatus }
                        : subscriptionPLAN
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update Subscription Plan status");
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

                                        <h5 className="mb-0 fw-bold">All Subscription Plan</h5>

                                        <Link href="/admin/subscriptionplan/addsubscriptionplan">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Subscription Plan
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
                                                            <th>Name</th>
                                                            <th>price</th>
                                                            <th>Business Limit</th>
                                                            <th>Manage</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allSubscriptionPlan.map((SubscriptionPlan, index) => (
                                                            <tr key={SubscriptionPlan.subscriptionplan_id}>
                                                                <td>{index + 1}</td>
                                                                <td className="fw-semibold">{SubscriptionPlan.subscription_plan}</td>
                                                                <td className="fw-semibold">{SubscriptionPlan.subscription_plan_price}</td>
                                                                <td className="fw-semibold">{SubscriptionPlan.max_business_limit}</td>
                                                                   <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={SubscriptionPlan.status === 1}
                                                                            onChange={() => handleenableToggle(SubscriptionPlan.subscriptionplan_id, SubscriptionPlan.status)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/subscriptionplan/editsubscriptionplan/${SubscriptionPlan.subscriptionplan_id}`}
                                                                            className="btn btn-sm btn-edit btn-success"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(SubscriptionPlan.subscriptionplan_id )}>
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
