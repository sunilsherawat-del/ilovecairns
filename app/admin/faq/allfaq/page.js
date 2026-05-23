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
    const [allFaq, setAllFaq] = useState([])
    const [loading, setLoading] = useState(true);


    const faqlist = async () => {
        setLoading(true);
        try {
            const token = sessionStorage.getItem(('token'));
            const response = await axios.get('admin/all-faq', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            
            setAllFaq(response.data.data || []);

            setLoading(false);
        } catch (error) {
            console.log("Fetch Business Error:", error);
            toast.error(error.response?.data?.message || "Failed to fetch faq");
            setLoading(false);
        }
    }

    useEffect(() => {
        faqlist();
    }, []);
    const handledelete = async (faq_id) => {
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                `admin/delete-faq/${faq_id}`,
                {}, // empty body
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            toast.success(response.data.message);
            setAllSubscriptionPlan(prev => prev.filter(faq => faq.faq_id !== faq_id));
        } catch (error) {
            console.log("eroor===>",error);
            
            toast.error(error.response?.data?.message || "Failed to delete faq");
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

                                        <h5 className="mb-0 fw-bold">All Faq</h5>

                                        <Link href="/admin/faq/addfaq">
                                            <button className="btn btn-primary btn-lg px-3">
                                                + Add New Faq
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
                                                            <th>Sequence</th>
                                                            <th>Answer</th>
                                                            <th style={{ width: "200px" }}>Action</th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>

                                                        {allFaq.map((Faq, index) => (
                                                            <tr key={Faq.faq_id}>
                                                                <td>{index + 1}</td>
                                                                <td className="fw-semibold">{Faq.question}</td>
                                                                <td className="fw-semibold">{Faq.sequence}</td>
                                                                <td className="fw-semibold">{Faq.answer}</td>
                                                                <td>
                                                                    <div className="d-flex gap-2 justify-content-center">

                                                                        <Link
                                                                            href={`/admin/faq/editfaq/${Faq.faq_id}`}
                                                                            className="btn btn-sm btn-edit btn-success"
                                                                        >
                                                                            Edit
                                                                        </Link>

                                                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(Faq.faq_id )}>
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
