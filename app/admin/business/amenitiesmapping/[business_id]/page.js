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
    const [selectedAmenities, setSelectedAmenities] = useState([]);
    const [allamenities, setAllAmenities] = useState([]);

    const handleCheckbox = async (amenities_id) => {
        try {
            const token = sessionStorage.getItem("token");

            const response = await axios.post(
                `admin/business-amenites-mapping/${business_id}`,
                { amenities_id },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // UI update (important)
            setSelectedAmenities((prev) =>
                prev.includes(amenities_id)
                    ? prev.filter(id => id !== amenities_id)
                    : [...prev, amenities_id]
            );

            toast.success(response.data.message);

        } catch (error) {
            toast.error(error.response?.data?.message || "Error");
        }
    };

    const Amenitieslist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get(`admin/all-amenities`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllAmenities(response.data.data);
        } catch (error) {
            console.log("Fetch Amenities Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch Amenities");
        }
    }

    useEffect(() => {
        Amenitieslist();
    }, []);


    const getSelectedAmenities = async () => {
        try {
            const token = sessionStorage.getItem("token");

            const res = await axios.get(
                `admin/business-amenites-mapping-detail/${business_id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const ids = res.data.data.map(item => item.amenities_id);
            setSelectedAmenities(ids);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        Amenitieslist();
        getSelectedAmenities();
    }, []);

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

                                        <h5 className="mb-0 fw-bold">Amenities mapping</h5>
                                         <div className='d-flex gap-3'>

                                            <Link href={`/admin/business/allbusiness/`}>
                                                <button className="btn btn-primary btn-lg px-3">
                                                    - All Business
                                                </button>
                                            </Link>
                                        </div>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form>
                                                <div className='container '>
                                                    <div className="row">
                                                        {allamenities.map((amenities) => (
                                                            <div className='col-md-2 mb-3 form'>
                                                                <div className="form-check">
                                                                    <input
                                                                        className="form-check-input"
                                                                        type="checkbox"
                                                                        checked={selectedAmenities.includes(amenities.amenities_id)}
                                                                        onChange={() => handleCheckbox(amenities.amenities_id)}
                                                                    />
                                                                    <label className="form-check-label" htmlFor="flexCheckIndeterminate">
                                                                        {amenities.amenities_name}
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        ))}

                                                    </div>
                                                </div>


                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Amenities</button>

                                                </div>
                                            </form>
                                        </div>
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
