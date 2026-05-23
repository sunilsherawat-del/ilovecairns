"use client";
import React, { useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header'
import Navigation from '../../../Navigation'
import '../../../assets/base.css'
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

     const {business_id} = useParams();
    const [toogle, setToggle] = useState(false);
        
            const handleToggle = () => {
                setToggle((prev) => !prev);
            };
    const [service, setService] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");
    
            const response = await axios.post(
                `admin/add-service/${business_id}`,{
                    business_service:service,
                    business_id:business_id
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );


            toast.success(response.data.message);
            setService('')
        } catch (error) {
            toast.error(error.response?.data?.message);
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

                                        <h5 className="mb-0 fw-bold">Add New Service</h5>

                                        <Link href={`/admin/business/allservice/${business_id}`}>
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Service
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">
                                                    
                                                       
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Service</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Service' value={service} onChange={(e) => setService(e.target.value)} />
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">
                                                    <button type="submit" className="btn btn-success mt-3">Add Service</button>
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
