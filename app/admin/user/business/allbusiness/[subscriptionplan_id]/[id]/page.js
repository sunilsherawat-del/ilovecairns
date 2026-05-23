"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../../UserHeader'
import Navigation from '../../../../UserNavigation'
import '../../../../../assets/base.css'
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
    //  const business_id = sessionStorage.getItem('business_id');
   const [business_id, setBusinessId] = useState(null);
    const { subscriptionplan_id, id } = useParams();
    const [toogle, setToggle] = useState(false);
    const [businessName, setBusinessName] = useState();
    const [businessUserID, setBusinessUserID] = useState();
    const [businessSubscriptionPlanID, setBusinessSubscriptionPlanID] = useState();
    const [allbusiness, setAllBusiness] = useState([])
useEffect(() => {
    const id = sessionStorage.getItem("business_id");
    setBusinessId(id);
}, []);
 const handleClaim = async () => {
    try {
        const token = sessionStorage.getItem("token");

        const response = await axios.put(
            `admin/edit-business-claim/${business_id}`,
            {
                user_id: id,
                subscriptionplan_id: subscriptionplan_id
            },
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );

        toast.success(response.data.message);

        setAllBusiness(prev =>
            prev.map(b =>
                String(b.business_id) === String(business_id)
                    ? { ...b, user_id: id, subscriptionplan_id }
                    : b
            )
        );

        setBusinessUserID(id);
        setBusinessSubscriptionPlanID(subscriptionplan_id);

    } catch (error) {
        toast.error("Claim failed");
    }
};;

useEffect(() => {
    if (!business_id) return;
}, [business_id]);
    useEffect(() => {
        const fetchclaimBusiness = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/user/detail-business/${business_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setBusinessName(data.business_name);
                setBusinessSubscriptionPlanID(data.subscriptionplan_id);
                setBusinessUserID(data.user_id);


            } catch (error) {
                console.log("error=======>", error);

                toast.error("Failed to fetch Business details");
            }
        };

        if (business_id) fetchclaimBusiness();
    }, [business_id]);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [loading, setLoading] = useState(true);
    const [allSubscriptionPlan, setAllSubscriptionPlan] = useState([]);
    const subscriptionPlanlist = async () => {
        try {
            const token = sessionStorage.getItem("token");

            const response = await axios.get(
                "admin/all-subscription-plan",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setAllSubscriptionPlan(response.data.data);
        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch plans");
        }
    };
    useEffect(() => {
        subscriptionPlanlist();
    }, []);
    const businesslist = async () => {
        try {

            const token = sessionStorage.getItem('token');

            const response = await axios.get(
                "admin/user/all-business",
                {
                    params: {
                        user_id: id,
                        subscriptionplan_id: subscriptionplan_id
                    },
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setAllBusiness(response.data.data);
        } catch (error) {
            console.log("Fetch Business Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Business");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (subscriptionplan_id && id) {
            businesslist();
        }
    }, [subscriptionplan_id, id]);

    const selectedPlan = allSubscriptionPlan.find(
        (p) => p.subscriptionplan_id == subscriptionplan_id
    );

    const featureList = React.useMemo(() => {
        return selectedPlan?.features
            ? selectedPlan.features.split(",").map(f => f.trim())
            : [];
    }, [selectedPlan]);
    console.log("selected plan====>", selectedPlan);

    const handledelete = async (business_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/user/delete-business/${business_id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllBusiness(prev => prev.filter(banner => banner.business_id !== business_id));
        } catch (error) {
            console.log("eroor===>", error);

            toast.error(error.response?.data?.message || "Failed to delete Business");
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

                                    {Number(businessUserID) === 0 && Number(businessSubscriptionPlanID) === 0 && (
                                        <div className='d-flex justify-content-between align-items-center'>
                                            <h3>{businessName}</h3>
                                            <button onClick={handleClaim}>Claim</button>
                                        </div>
                                    )}
                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">All Business</h5>
                                        <div className='d-flex gap-3'>
                                            <Link href={`/admin/user/subscription/${id}`}>
                                                <button className="btn btn-info btn-lg px-3">
                                                    All Subscription Plans
                                                </button>
                                            </Link>
                                            {selectedPlan && allbusiness.length < selectedPlan.max_business_limit ? (
                                                <Link href={`/admin/user/business/addbusiness/${subscriptionplan_id}/${id}`}>
                                                    <button className="btn btn-primary btn-lg px-3">
                                                        + Add New Business
                                                    </button>
                                                </Link>
                                            ) : (
                                                <button className="btn btn-secondary btn-lg px-3" disabled>
                                                    Limit Reached ({selectedPlan?.max_business_limit})
                                                </button>
                                            )}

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
                                                            <th>URL</th>
                                                            <th>Meta Title</th>
                                                            {featureList.includes("amenities") ? (
                                                                <th style={{ width: "200px" }}>Manage</th>
                                                            ) : null}
                                                            {featureList.includes("gallery") ? (
                                                                <th style={{ width: "200px" }}>Manage</th>
                                                            ) : null}
                                                            {featureList.includes("service") ? (
                                                                <th style={{ width: "200px" }}>Manage</th>
                                                            ) : null}
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allbusiness.map((business, index) => (
                                                            <tr key={business.business_id}>
                                                                <td>{index + 1}</td>

                                                                <td>
                                                                    {business.business_image ? (
                                                                        <img
                                                                            src={business.business_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/business/${business.business_image}` : '/placeholder.png'}
                                                                            alt={business.business_image}
                                                                            style={{ width: "100px", height: "100px", borderRadius: "4px", }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{business.business_name}</td>
                                                                <td className="fw-semibold">{business.business_url}</td>
                                                                <td className="fw-semibold">{business.business_meta_title}</td>
                                                                {featureList.includes("amenities") ? (
                                                                    <td>
                                                                        <div className="d-flex gap-2 justify-content-center">
                                                                            <Link
                                                                                href={`/admin/business/amenitiesmapping/${business.business_id}`}
                                                                                className="btn btn-sm btn-info"
                                                                            >
                                                                                Amenities ({business.amenities_count})
                                                                            </Link>
                                                                        </div>
                                                                    </td>
                                                                ) : null}

                                                                {featureList.includes("gallery") ? (
                                                                    <td>
                                                                        <div className="d-flex gap-2 justify-content-center">

                                                                            <Link
                                                                                href={`/admin/business/allgallery/${business.business_id}`}
                                                                                className="btn btn-sm btn-edit btn-info"
                                                                            > Gallery
                                                                            </Link>
                                                                        </div>
                                                                    </td>
                                                                ) : null}
                                                                {featureList.includes("service") ? (
                                                                    <td>
                                                                        <div className="d-flex gap-2 justify-content-center">

                                                                            <Link
                                                                                href={`/admin/business/allservice/${business.business_id}`}
                                                                                className="btn btn-sm btn-edit btn-info"
                                                                            > Service
                                                                            </Link>
                                                                        </div>
                                                                    </td>
                                                                ) : null}
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/user/business/editbusiness/${business.business_id}`}
                                                                            className="btn btn-sm btn-edit btn-success"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(business.business_id)}>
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
