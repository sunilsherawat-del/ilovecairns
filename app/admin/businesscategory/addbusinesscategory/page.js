"use client";
import React, { useState, useRef } from 'react';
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
    const [categoryname, setCategoryName] = useState();
    const [categoryurl, setCategorUrl] = useState();
    const [sequence, setSequence] = useState();
    const [CategoryImage, setCategoryImage] = useState(null);
    const categoryInputRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("business_category_name", categoryname);
            formData.append("business_category_url", categoryurl);
            formData.append("sequence", sequence);
            formData.append("business_category_image", CategoryImage);

            const response = await axios.post(
                "admin/add-business-category",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            setCategoryName('');
            setCategorUrl('');
            setSequence('')
            setCategoryImage(null);
            if (categoryInputRef.current) categoryInputRef.current.value = "";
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

                                        <h5 className="mb-0 fw-bold">Add New Business Category</h5>

                                        <Link href="/admin/businesscategory/allbusinesscategory">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Business Category
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">

                                                        {/* Blog Title  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Name</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Name' value={categoryname} onChange={(e) => setCategoryName(e.target.value)} />
                                                        </div>
                                                        {/* Blog Url  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Url</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Url' value={categoryurl} onChange={(e) => setCategorUrl(e.target.value)} />
                                                        </div>

                                                        {/* Blog Banner Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="business_category_image"
                                                                className='form-control'
                                                                ref={categoryInputRef}
                                                                onChange={(e) => setCategoryImage(e.target.files[0])}
                                                            />
                                                        </div>

                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Sequence</label><br />
                                                            <input type="number" name="" className='form-control' placeholder='Enter Sequence' value={sequence} onChange={(e) => setSequence(e.target.value)} />
                                                        </div>


                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">
                                                    <button type="submit" className="btn btn-success mt-3">Add Business Category</button>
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
