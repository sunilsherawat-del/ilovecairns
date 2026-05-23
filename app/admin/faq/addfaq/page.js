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
    const [question, setQuestion] = useState();
    const [answer, setAnswer] = useState();
    const [sequence, setSequence] = useState();


    

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");



            const response = await axios.post(
                "admin/add-faq",
                {
                    question,
                    answer,
                    sequence,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(response.data.message);

            setQuestion('');
            setAnswer('');
            setSequence('');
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

                                        <h5 className="mb-0 fw-bold">Add New FAQ</h5>

                                        <Link href="/admin/faq/allfaq">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All FAQ
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">
                                                        
                                                        {/* Question  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Question</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Question' value={question} onChange={(e) => setQuestion(e.target.value)} />
                                                        </div>
                                                        {/*  Sequence  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Sequence</label><br />
                                                            <input type="number" name="" className='form-control' placeholder='Enter Sequence' value={sequence} onChange={(e) => setSequence(e.target.value)} />
                                                        </div>
                                                   
                                                        {/* Billing Cycle  */}
                                                        <div className="col-md-6 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Answer</label><br />
                                                             <textarea
                                                                className="form-control" setProfessionLocaton
                                                                placeholder="Enter Answer"
                                                                value={answer}
                                                                onChange={(e) => setAnswer(e.target.value)}
                                                                style={{ height: "100px", width: "100%" }}
                                                            ></textarea>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add FAQ</button>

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
