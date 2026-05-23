"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../UserHeader';
import Navigation from '../../UserNavigation'
import '../../../assets/base.css'
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import useAxiosInstances from '@/config/axios.config';
const stripePromise = loadStripe('pk_test_51T0bhgDnrt7R28YWfmap2npxBwx2CtvXOx6JRKCHkhD8qh0jgNmNzMGWgj0CkbM0DQgyGzZRq9XmvSeJM31Wd2Q600J6h2AHr8');
function page() {
    const { axios } = useAxiosInstances();
    const user_id = sessionStorage.removeItem("userId");
    const { id } = useParams();
    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [allSubscriptionPlan, setAllSubscriptionPlan] = useState([])
    const [allSubscriptionUser, setAllSubscriptionUser] = useState([])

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

    const subscriptionListUser = async () => {
        try {
            const token = sessionStorage.getItem('token');

            const response = await axios.get(
                `admin/subscription-user-all/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAllSubscriptionUser(response.data.data || []);
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
        subscriptionListUser();
    }, [])
    const hasAnySubscription = () => {
        return allSubscriptionUser.length > 0;
    };


    const handleCheckout = async (plan) => {
        try {
            const token = sessionStorage.getItem('token');

            //  1. USER ALREADY HAS SUBSCRIPTION
            if (hasAnySubscription()) {
                window.location.href = `/admin/user/business/allbusiness/${plan.subscriptionplan_id}/${id}`;
                return;
            }
            //  FREE PLAN (Stripe skip)
            if (Number(plan.subscription_plan_price) === 0) {

                const res = await axios.post(
                    'admin/free-subscription',
                    {
                        subscriptionplan_id: plan.subscriptionplan_id,
                        user_id: id,
                        subscription_plan: plan.subscription_plan,
                        subscription_plan_price: 0,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                //  Direct redirect
                window.location.href = `/admin/user/business/allbusiness/${plan.subscriptionplan_id}/${id}`;
                return;
            }

            //  PAID PLAN → Stripe
            const res = await axios.post(
                'admin/subscription-user-payment',
                {
                    subscriptionplan_id: plan.subscriptionplan_id,
                    user_id: id,
                    subscription_plan: plan.subscription_plan,
                    subscription_plan_price: plan.subscription_plan_price * 100,
                    quantity: 1,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            window.location.href = res.data.url;

        } catch (err) {
            console.log(err);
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

                                        {
                                            user_id ? (
                                                <Link href={`/admin/user/dashboard/${id}`}>
                                                    <button className="btn btn-primary btn-lg px-3">
                                                        User Dashboard
                                                    </button>
                                                </Link>
                                            ) : (
                                                <Link href="/admin/registeruser">
                                                    <button className="btn btn-primary btn-lg px-3">
                                                        All User
                                                    </button>
                                                </Link>
                                            )
                                        }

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
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allSubscriptionPlan.map((SubscriptionPlan, index) => (
                                                            <tr key={SubscriptionPlan.subscriptionplan_id}>
                                                                <td>{index + 1}</td>
                                                                <td className="fw-semibold">{SubscriptionPlan.subscription_plan}</td>
                                                                <td className="fw-semibold">{SubscriptionPlan.subscription_plan_price}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        {hasAnySubscription() ? (

                                                                            <button
                                                                                className="btn btn-sm btn-info"
                                                                                onClick={() => handleCheckout(SubscriptionPlan)}
                                                                            >
                                                                                Business
                                                                            </button>

                                                                        ) : Number(SubscriptionPlan.subscription_plan_price) === 0 ? (

                                                                            <button
                                                                                className="btn btn-sm btn-info"
                                                                                onClick={() => handleCheckout(SubscriptionPlan)}
                                                                            >
                                                                                Business Free
                                                                            </button>

                                                                        ) : (

                                                                            <button
                                                                                className="btn btn-sm btn-primary"
                                                                                onClick={() => handleCheckout(SubscriptionPlan)}
                                                                            >
                                                                                Pay Now
                                                                            </button>

                                                                        )}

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
