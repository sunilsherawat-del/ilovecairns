"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header';
import Navigation from '../../../Navigation';
import '../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [name, setName] = useState();
    const [price, setPeice] = useState();
    const [billingCycle, setBillingCyclee] = useState();
    const [features, setFeatures] = useState();
    const {subscriptionplan_id } = useParams();
    const [businesslimit, setBusinesslimit] = useState();

    // Fetch banner details by ID
    useEffect(() => {
        const fetchSubscriptionPlan = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-subscription-plan/${subscriptionplan_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setName(data.subscription_plan);
                setPeice(data.subscription_plan_price);
                setBillingCyclee(data.subscription_plan_billing_cycle);
                setFeatures(data.features);
                setBusinesslimit(data.max_business_limit)

            } catch (error) {
                console.log("error=======>", error);
                toast.error("Failed to fetch event details");
            }
        };

        if (subscriptionplan_id) fetchSubscriptionPlan();
    }, [subscriptionplan_id]);


    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/update-subscription-plan/${subscriptionplan_id}`,
                {
                    subscription_plan: name,
                    subscription_plan_price: price,
                    subscription_plan_billing_cycle: billingCycle,
                    features,
                    max_business_limit:businesslimit
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            );
            toast.success(response.data.message);
        } catch (error) {
            console.log("error:", error);
            toast.error(error.response?.data?.message || "Failed to update Subscription plan");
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
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <h1 className="h2 text-white">Edit Subscription Plan</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Subscription Plan</h5>
                                        <Link href="/admin/subscriptionplan/allsubscriptionplan">
                                            <button className="btn btn-primary btn-lg px-3">- All Subscription Plan</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>
                                            {/* Name  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Name</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Name' value={name} onChange={(e) => setName(e.target.value)} />
                                            </div>
                                            {/*  Price  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Price</label><br />
                                                <input type="number" name="" className='form-control' placeholder='Enter Price' value={price} onChange={(e) => setPeice(e.target.value)} />
                                            </div>

                                            {/* Billing Cycle  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Billing Cycle</label><br />
                                                <input type="TEXT" name="" className='form-control' placeholder='Enter Billing Cycle' value={billingCycle} onChange={(e) => setBillingCyclee(e.target.value)} />
                                            </div>
                                            {/* Features */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Features</label><br />
                                                <input type="TEXT" name="" className='form-control' placeholder='Enter Features' value={features} onChange={(e) => setFeatures(e.target.value)} />
                                            </div>
                                             {/* Business Limit */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Business Limit</label><br />
                                                            <input type="TEXT" name="" className='form-control' placeholder='Enter Business Limit' value={businesslimit} onChange={(e) => setBusinesslimit(e.target.value)} />
                                                        </div>
                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Subscription Plan</button>

                                            </div>
                                        </form>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default page;