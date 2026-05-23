"use client";
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header';
import Navigation from '../../../Navigation';
import '../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';

function page() {
    const [toogle, setToggle] = useState(false);
        
            const handleToggle = () => {
                setToggle((prev) => !prev);
            };
    const [categoryName, setCategoryName] = useState();
    const [categoryurl, setCategoryUrl] = useState();
    const [sequence, setSequence] = useState();
    const [categoryImage, setCategoryImage] = useState(null);
    const [existingbannerImage, setExistingBannerImage] = useState("");
    const { profession_category_id } = useParams();


    // Fetch banner details by ID
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `http://localhost:3000/api/admin/detail-profession-category/${profession_category_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setCategoryName(data.profession_category_name);
                setCategoryUrl(data.profession_category_url);
                setSequence(data.sequence);
                setExistingBannerImage(data.profession_category_image);

            } catch (error) {
                toast.error("Failed to fetch Profession Category details");
            }
        };

        if (profession_category_id) fetchCategory();
    }, [profession_category_id]);

    const handleBannerImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setCategoryImage(e.target.files[0]);
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("profession_category_name", categoryName);
            formData.append("profession_category_url", categoryurl);
            formData.append("sequence", sequence);

            if (categoryImage) {
                formData.append("profession_category_image", categoryImage);
            }

            const response = await axios.post(
                `http://localhost:3000/api/admin/update-profession-category/${profession_category_id}`,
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
            toast.error(error.response?.data?.message || "Failed to update blog");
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
                            <h1 className="h2 text-white">Edit Profession Category</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Profession Category</h5>
                                        <Link href="/admin/professioncategory/allprofessioncategory">
                                            <button className="btn btn-primary btn-lg px-3">- All Profession Category</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>


                                            {/* Blog Title  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Nmae</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Name' value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />
                                            </div>
                                            {/* Blog Url  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Url</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter  Url' value={categoryurl} onChange={(e) => setCategoryUrl(e.target.value)} />
                                            </div>

                                            {/* Blog Banner Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="profession_category_image"
                                                    onChange={handleBannerImageChange}
                                                    accept="image/*"
                                                />
                                                {existingbannerImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`http://localhost:3000/image/profession/category/${existingbannerImage}`}
                                                            alt={categoryName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Sequence</label><br />
                                                <input type="number" name="" className='form-control' placeholder='Enter Sequence' value={sequence} onChange={(e) => setSequence(e.target.value)} />
                                            </div>


                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Profession Category</button>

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