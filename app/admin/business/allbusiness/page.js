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
    const [allbusiness, setAllBusiness] = useState([])
    const [loading, setLoading] = useState(true);


    const businesslist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-business', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllBusiness(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Business Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Business");
            setLoading(false);
        }
    }

    useEffect(() => {
        businesslist();
    }, []);
    const handledelete = async (business_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-business/${business_id}`,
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
            console.log("eroor===>",error);
            
            toast.error(error.response?.data?.message || "Failed to delete Business");
        }
    }
    const handlePopularToggle = async (business_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newStatus = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `admin/home-business/${business_id}`,
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllBusiness(prev =>
                prev.map(business =>
                    business.business_id === business_id
                        ? { ...business, status: newStatus }
                        : business
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };


    const handlefeaturedToggle = async (business_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newFeatureds = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `admin/featured-business/${business_id}`,
                { featured: newFeatureds },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllBusiness(prev =>
                prev.map(business =>
                    business.business_id === business_id
                        ? { ...business, featured: newFeatureds }
                        : business
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

    const handlepublishedToggle = async (business_id, currentStatus) => {
        try {
            const token = sessionStorage.getItem("token");

            const newpublished = currentStatus === 1 ? 0 : 1;

            const response = await axios.put(
                `admin/published-business/${business_id}`,
                { published: newpublished },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);

            // UI update
            setAllBusiness(prev =>
                prev.map(business =>
                    business.business_id === business_id
                        ? { ...business, published: newpublished }
                        : business
                )
            );

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

      // Page Data =============>

  const [pageName, setPageName] = useState("");
  useEffect(() => {
    const fetchPage = async () => {
      try {
        const response = await axios.get("front/page-detail/6");
        setPageName(response.data.data.page_name);


      } catch (error) {
        console.log("Error====>", error);
      }
    };

    fetchPage();
  }, []);
  // Page Data =============>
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

                                        <h5 className="mb-0 fw-bold">All Business</h5>

                                        <Link href="/admin/business/addbusiness">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Business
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
                                                            <th>URL</th>
                                                            <th>Meta Title</th>
                                                            <th>{pageName} Manage</th>
                                                            <th>Featured Manage</th>
                                                            <th>Publish</th>
                                                            <th style={{ width: "200px" }}>Manage</th>
                                                            <th style={{ width: "200px" }}>Manage</th>
                                                            <th style={{ width: "200px" }}>Manage</th>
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
                                                                <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={business.status === 1}
                                                                            onChange={() => handlePopularToggle(business.business_id, business.status)}
                                                                        />
                                                                    </div>
                                                                </td>

                                                                 <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={business.featured === 1}
                                                                            onChange={() => handlefeaturedToggle(business.business_id, business.featured)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="form-check form-switch">
                                                                        <input
                                                                            className="form-check-input float-none ms-auto"
                                                                            type="checkbox"
                                                                            role="switch"
                                                                            checked={business.published === 1}
                                                                            onChange={() => handlepublishedToggle(business.business_id, business.published)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business/amenitiesmapping/${business.business_id}`}
                                                                            className="btn btn-sm btn-edit btn-info"
                                                                        >
                                                                            Amenities({business.amenities_count})
                                                                        </Link>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business/allgallery/${business.business_id}`}
                                                                            className="btn btn-sm btn-edit btn-info"
                                                                        > Gallery
                                                                        </Link>
                                                                    </div>
                                                                </td>
                                                                 <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business/allservice/${business.business_id}`}
                                                                            className="btn btn-sm btn-edit btn-info"
                                                                        > Service
                                                                        </Link>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/business/editbusiness/${business.business_id}`}
                                                                            className="btn btn-sm btn-edit btn-success"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(business.business_id )}>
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
