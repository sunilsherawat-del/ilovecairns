"use client";
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header';
import Navigation from '../../../Navigation';
import '../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
function page() {
    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [professionName, setProfessionName] = useState();
    const [professionUrl, setProfessionUrl] = useState();
    const [professiondesignation, setProfessionDesignation] = useState();
    const [professiontime, setProfessionTime] = useState();
    const [professionlocaton, setProfessionLocaton] = useState();
    const [professionfess, setProfessionFess] = useState();
    const [professionmap, setProfessionMap] = useState();
    const [bannerImage, setBannerImage] = useState(null);
    const [existingbannerImage, setExistingBannerImage] = useState("");
    const [existingcoverImage, setExistingCoverImage] = useState("");
    const [coverImage, setCoverImage] = useState(null);
    const [professionoverview, setProfessionOverview] = useState();
    const [professionClientDetail, setprofessionClientDetail] = useState();
    const [professionQuickInfo, setProfessionQuickInfo] = useState();
    const [professionMetaTitle, setProfessionMetaTitle] = useState();
    const [professionMetaDescription, setProfessionMetaDescription] = useState();
    const [professionCategory, setProfessionCategory] = useState([]);
    const [selectedProfessionCategoryId, setSelectedProfessionCategoryId] = useState("");
    const { profession_id } = useParams();


    // Fetch all Profession Category for dropdown
    useEffect(() => {
        const fetchPages = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get("http://localhost:3000/api/admin/all-profession-category", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setProfessionCategory(response.data.data || []);
            } catch (error) {
                toast.error("Failed to fetch Category");
            }
        };
        fetchPages();
    }, []);

    // Fetch banner details by ID
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `http://localhost:3000/api/admin/detail-profession/${profession_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setProfessionName(data.profession_name);
                setProfessionUrl(data.profession_url);
                setProfessionDesignation(data.profession_designation);
                setProfessionTime(data.profession_time);
                setExistingBannerImage(data.profession_banner_image);
                setExistingCoverImage(data.profession_image);
                setProfessionLocaton(data.profession_location);
                setProfessionFess(data.profession_fess);
                setProfessionMap(data.profession_map);
                setProfessionOverview(data.profession_overview);
                setprofessionClientDetail(data.clinic_details);
                setProfessionQuickInfo(data.quick_info);
                setProfessionMetaTitle(data.profession_meta_title);
                setProfessionMetaDescription(data.profession_meta_description);
                setSelectedProfessionCategoryId(data.profession_category_id);


            } catch (error) {
                toast.error("Failed to fetch blog details");
            }
        };

        if (profession_id) fetchBlog();
    }, [profession_id]);

    const handleBannerImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setBannerImage(e.target.files[0]);
        }
    };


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
            formData.append("profession_name", professionName);
            formData.append("profession_url", professionUrl);
            formData.append("profession_designation", professiondesignation);
            formData.append("profession_time", professiontime);
            formData.append("profession_location", professionlocaton);
            formData.append("profession_fess", professionfess);
            formData.append("profession_map", professionmap);
            formData.append("profession_overview", professionoverview);
            formData.append("clinic_details", professionClientDetail);
            formData.append("quick_info", professionQuickInfo);
            formData.append("profession_meta_title", professionMetaTitle);
            formData.append("profession_meta_description", professionMetaDescription);
            formData.append("profession_category_id", selectedProfessionCategoryId);
            if (bannerImage) {
                formData.append("profession_banner_image", bannerImage);
            }

            if (coverImage) {
                formData.append("profession_image", coverImage);
            }

            const response = await axios.post(
                `http://localhost:3000/api/admin/update-profession/${profession_id}`,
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
            toast.error(error.response?.data?.message || "Failed to update Profession");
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
                            <h1 className="h2 text-white">Edit Profession</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Profession</h5>
                                        <Link href="/admin/profession/allprofession">
                                            <button className="btn btn-primary btn-lg px-3">- All Profession</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Select Profession Caregory</label>
                                                <select
                                                    className="form-control"
                                                    value={selectedProfessionCategoryId || ""}
                                                    onChange={(e) => setSelectedProfessionCategoryId(e.target.value)}
                                                >
                                                    <option value="">== Select Profession Caregory ==</option>
                                                    {professionCategory.map((Category) => (
                                                        <option
                                                            key={Category.profession_category_id}
                                                            value={String(Category.profession_category_id)}
                                                        >
                                                            {Category.profession_category_name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>


                                            {/* Name  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Name</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Name' value={professionName} onChange={(e) => setProfessionName(e.target.value)} />
                                            </div>
                                            {/*  Url  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Url</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter  Url' value={professionUrl} onChange={(e) => setProfessionUrl(e.target.value)} />
                                            </div>

                                            {/* Blog Banner Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Banner Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="blogbanner_image"
                                                    onChange={handleBannerImageChange}
                                                    accept="image/*"
                                                />
                                                {existingbannerImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`http://localhost:3000/image/profession/banner/${existingbannerImage}`}
                                                            alt={professionName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                            {/* Blog Cover Image */}

                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Cover Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    onChange={handleCoverImageChange}
                                                    accept="image/*"
                                                />
                                                {existingcoverImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`http://localhost:3000/image/profession/${existingcoverImage}`}
                                                            alt={professionName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Designation  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Designation</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Designation' value={professiondesignation} onChange={(e) => setProfessionDesignation(e.target.value)} />
                                            </div>

                                            {/* Time  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Time</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Time' value={professiontime} onChange={(e) => setProfessionTime(e.target.value)} />
                                            </div>
                                            {/* Location  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Location</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Location' value={professionlocaton} onChange={(e) => setProfessionLocaton(e.target.value)} />
                                            </div>
                                            {/* Fees  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Fees</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Fees' value={professionfess} onChange={(e) => setProfessionFess(e.target.value)} />
                                            </div>

                                            {/* Map  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Map</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Map' value={professionmap} onChange={(e) => setProfessionMap(e.target.value)} />
                                            </div>

                                            {/* Meta Title  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Meta Title</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Meta Title' value={professionMetaTitle} onChange={(e) => setProfessionMetaTitle(e.target.value)} />
                                            </div>

                                            {/*  Meta Description  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Meta Description</label><br />
                                                <textarea
                                                    className="form-control" setProfessionLocaton
                                                    placeholder="Enter Meta Description"
                                                    value={professionMetaDescription}
                                                    onChange={(e) => setProfessionMetaDescription(e.target.value)}
                                                    style={{ height: "80px", width: "100%" }}
                                                ></textarea>
                                            </div>
                                            {/* Clinic Details  */}
                                            <div className="col-md-6 mb-3 form">
                                                <label className='mb-1' htmlFor="">Clinic Details</label><br />

                                                <CKEditor
                                                    editor={ClassicEditor}
                                                    data={professionClientDetail || ""}
                                                    onChange={(event, editor) => {
                                                        const data = editor.getData();
                                                        setprofessionClientDetail(data);
                                                    }}
                                                />
                                            </div>
                                            {/* Quick Info  */}
                                            <div className="col-md-6 mb-3 form">
                                                <label className='mb-1' htmlFor="">Quick Info</label><br />

                                                <CKEditor
                                                    editor={ClassicEditor}
                                                    data={professionQuickInfo || ""}
                                                    onChange={(event, editor) => {
                                                        const data = editor.getData();
                                                        setProfessionQuickInfo(data);
                                                    }}
                                                />
                                            </div>

                                            {/* Overview  */}
                                            <div className="col-md-12 mb-3 form">
                                                <label className='mb-1' htmlFor="">Overview</label><br />

                                                <CKEditor
                                                    editor={ClassicEditor}
                                                    data={professionoverview || ""}
                                                    onChange={(event, editor) => {
                                                        const data = editor.getData();
                                                        setProfessionOverview(data);
                                                    }}
                                                />
                                            </div>

                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Profession</button>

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