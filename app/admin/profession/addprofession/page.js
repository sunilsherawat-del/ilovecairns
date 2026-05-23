"use client";
import dynamic from "next/dynamic";
import axios from 'axios'
import React, { useState, useRef, useEffect } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
// import { CKEditor } from '@ckeditor/ckeditor5-react';
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
function page() {
    const Editor = dynamic(
  async () => {
    const { CKEditor } = await import("@ckeditor/ckeditor5-react");
    const ClassicEditor = await import("@ckeditor/ckeditor5-build-classic");
    
    return ({ data, onChange }) => (
      <CKEditor
        editor={ClassicEditor.default}
        data={data}
        onChange={onChange}
      />
    );
  },
  { ssr: false }
);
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
    const [coverImage, setCoverImage] = useState(null);
    const [professionoverview, setProfessionOverview] = useState();
    const [professionClientDetail, setprofessionClientDetail] = useState();
    const [professionQuickInfo, setProfessionQuickInfo] = useState();
    const [professionMetaTitle, setProfessionMetaTitle] = useState();
    const [professionMetaDescription, setProfessionMetaDescription] = useState();
    const [categorys, setCategory] = useState([]); // for dropdown
    const [selectedcategoryId, setSelectedCategoryId] = useState('');
    const bannerInputRef = useRef();
    const coverInputRef = useRef();


    // Fetch all Profession Category when component mounts
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    "http://localhost:3000/api/admin/all-profession-category",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                // Assuming response.data contains array of pages
                setCategory(response.data.data || []);
            } catch (error) {
                toast.error("Failed to fetch Category");
            }
        };
        fetchCategory();
    }, []);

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
            formData.append("profession_category_id", selectedcategoryId);
            formData.append("profession_banner_image", bannerImage);
            formData.append("profession_image", coverImage);

            const response = await axios.post(
                "http://localhost:3000/api/admin/add-profession",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            setProfessionName('');
            setProfessionUrl('');
            setProfessionDesignation('');
            setProfessionTime('');
            setProfessionFess('');
            setProfessionLocaton('');
            setProfessionMap('');
            setBannerImage(null);
            setCoverImage(null);
            setProfessionMetaTitle('');
            setProfessionMetaDescription('');
            setProfessionOverview('');
            setprofessionClientDetail('');
            setProfessionQuickInfo('');
            setSelectedCategoryId('');
            if (bannerInputRef.current) bannerInputRef.current.value = "";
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
                        <div
                            class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <h1 class="h2 text-white">Dashboard</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="row">

                                <div className="card card_main shadow-sm border-0 ">

                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">Add New Profession</h5>

                                        <Link href="/admin/profession/allprofession">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Profession
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">
                                                        {/* Page Dropdown */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Select Profession Category</label><br />
                                                            <select
                                                                className="form-control"
                                                                value={selectedcategoryId}
                                                                onChange={(e) => setSelectedCategoryId(e.target.value)}
                                                            >
                                                                <option value="">== Select Profession Category ==</option>
                                                                {categorys.map((category) => (
                                                                    <option key={category.profession_category_id} value={category.profession_category_id}>
                                                                        {category.profession_category_name || category.profession_category_name || `Page ${category.profession_category_id}`}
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


                                                        {/* Banner Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Banner Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="profession_banner_image"
                                                                className='form-control'
                                                                ref={bannerInputRef}
                                                                onChange={(e) => setBannerImage(e.target.files[0])}
                                                            />
                                                        </div>

                                                        {/* Blog Cover Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Cover Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="profession_image"
                                                                className='form-control'
                                                                ref={coverInputRef}
                                                                onChange={(e) => setCoverImage(e.target.files[0])}
                                                            />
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
                                                                style={{ height: "100px", width: "100%" }}
                                                            ></textarea>
                                                        </div>

                                                        {/* Clinic Details  */}
                                                        <div className="col-md-6 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Clinic Details</label><br />

                                                            <Editor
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

                                                            <Editor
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
                                                            <div style={{ minHeight: "400px" }}>

                                                                <Editor
                                                                    data={professionoverview || ""}
                                                                    onChange={(event, editor) => {
                                                                        setProfessionOverview(editor.getData());
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Profession</button>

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
