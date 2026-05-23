"use client";
import React, { useState, useRef, useEffect } from 'react';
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
    const [eventTitle, setEventTitle] = useState();
    const [eventLocation, setEventLocation] = useState();
    const [eventDate, setEventDate] = useState();
    const [coverImage, setCoverImage] = useState(null);
    const coverInputRef = useRef();


    

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("event_title", eventTitle);
            formData.append("event_location", eventLocation);
            formData.append("event_date", eventDate);
            formData.append("event_image", coverImage);

            const response = await axios.post(
                "admin/add-event",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            setEventTitle('');
            setEventLocation('');
            setEventDate('');
            setCoverImage(null);;
            if (coverInputRef.current) coverInputRef.current.value = "";
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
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

                                        <h5 className="mb-0 fw-bold">Add New Event</h5>

                                        <Link href="/admin/event/allevent">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Event
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">
                                                        
                                                        {/* Name  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Title' value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} />
                                                        </div>
                                                        {/*  Url  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Loation</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Location' value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} />
                                                        </div>

                                                        {/* Blog Cover Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="event_image"
                                                                className='form-control'
                                                                ref={coverInputRef}
                                                                onChange={(e) => setCoverImage(e.target.files[0])}
                                                            />
                                                        </div>
                                                      

                                                   
                                                        {/* Data  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Data</label><br />
                                                            <input type="date" name="" className='form-control' placeholder='Enter Location' value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Event</button>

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
