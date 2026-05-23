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
    const [eventTitle, setEventTitle] = useState();
    const [eventLocation, setEventLocation] = useState();
    const [eventDate, setEventDate] = useState();
    const [existingcoverImage, setExistingCoverImage] = useState("");
    const [coverImage, setCoverImage] = useState(null);
    const { event_id } = useParams();


    // Fetch banner details by ID
    useEffect(() => {
        const fetchEvent = async () => {    
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-event/${event_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setEventTitle(data.event_title);
                setEventLocation(data.event_location);
                setEventDate(data.event_date);
                setExistingCoverImage(data.event_image);
            } catch (error) {
                console.log("error=======>", error);

                toast.error("Failed to fetch event details");
            }
        };

        if (event_id) fetchEvent();
    }, [event_id]);



    const handleCoverImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setCoverImage(e.target.files[0]);
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("event_title", eventTitle);
            formData.append("event_location", eventLocation);
            formData.append("event_date", eventDate);
            if (coverImage) {
                formData.append("event_image", coverImage);
            }

            const response = await axios.post(
                `admin/update-event/${event_id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            toast.success(response.data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update event");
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
                            <h1 className="h2 text-white">Edit Event</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Event</h5>
                                        <Link href="/admin/event/allevent">
                                            <button className="btn btn-primary btn-lg px-3">- All Event</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>
                                            {/* Name  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Title</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Name' value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} />
                                            </div>
                                            {/*  Url  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Loation</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter  Url' value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} />
                                            </div>
                                            
                                            {/*  Image */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="accommodation_image"
                                                    onChange={handleCoverImageChange}
                                                    accept="image/*"
                                                />
                                                {existingcoverImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/event/${existingcoverImage}`}
                                                            alt={eventTitle}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Location  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Data</label><br />
                                                <input type="date" name="" className='form-control' placeholder='Enter Location' value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
                                            </div>

                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Event</button>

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