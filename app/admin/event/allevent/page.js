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
    const [allEvent, setAllEvent] = useState([])
    const [loading, setLoading] = useState(true);


    const businesslist = async () => {
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-event', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setAllEvent(response.data.data);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Business Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch accommodation");
            setLoading(false);
        }
    }

    useEffect(() => {
        businesslist();
    }, []);
    const handledelete = async (event_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-event/${event_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllEvent(prev => prev.filter(event => event.event_id !== event_id));
        } catch (error) {
            console.log("eroor===>",error);
            
            toast.error(error.response?.data?.message || "Failed to delete event");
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

                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">All Event</h5>

                                        <Link href="/admin/event/addevent">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Event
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
                                                            <th>Title</th>
                                                            <th>Loation</th>
                                                            <th>Event Data</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allEvent.map((Event, index) => (
                                                            <tr key={Event.event_id}>
                                                                <td>{index + 1}</td>
                                                                
                                                                <td>
                                                                    {Event.event_image ? (
                                                                      <img
                                                                        src={Event.event_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/event/${Event.event_image}` : '/placeholder.png'}
                                                                        alt={Event.event_image}
                                                                        style={{ width: "100px", height: "100px", borderRadius: "4px", }}
                                                                        />
                                                                    ) : (
                                                                        "No Image"
                                                                    )}
                                                                </td>
                                                                <td className="fw-semibold">{Event.event_title}</td>
                                                                <td className="fw-semibold">{Event.event_location}</td>
                                                                <td className="fw-semibold">{Event.event_date}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/event/editevent/${Event.event_id}`}
                                                                            className="btn btn-sm btn-edit btn-success"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(Event.event_id )}>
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
