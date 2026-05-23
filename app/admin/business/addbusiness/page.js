"use client";
import dynamic from "next/dynamic";
import React, { useState, useRef, useEffect } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';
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
function page() {
    const { axios } = useAxiosInstances();


    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [businessName, setBusinessName] = useState();
    const [businessUrl, setBusinesUrl] = useState();
    const [bannerImage, setBannerImage] = useState(null);
    const [coverImage, setCoverImage] = useState(null);
    const [logoImage, setLogoImage] = useState(null);
    const [businessMetaTitle, setBusinessMetaTitle] = useState();
    const [businessMetaDescription, setBusinessMetaDescription] = useState();
    const [businessAddress, setBusinessAddress] = useState();
    const [businessfeature, setBusinessFeature] = useState();
    const [openhoure, setOpenHoure] = useState();
    const [contactnumber, setContactNumber] = useState();
    const [abnnumber, setaAbnNumber] = useState();
    const [websiteurl, setWebsiteUrl] = useState();
    const [cityname, setCityName] = useState();
    const [businessmap, setBusinessMap] = useState();
    const [businessoverview, setBusinessOverview] = useState();
    const [facebooklink, setFacebooklink] = useState();
    const [instagramlink, setInstagramlink] = useState();
    const [tiktoklink, setTiktoklink] = useState();
    const [youtubelink, setYoutubelinke] = useState();
    const [whatsapplink, setWhatsapplink] = useState();
    const [categorys, setCategory] = useState([]); // for dropdown
    const [selectedcategoryId, setSelectedCategoryId] = useState('');
    const [allBusinessSubCategory, setAllBusinessSubCategory] = useState([]);
    const [selectedSubCategoryId, setSelectedSubCategoryId] = useState('');
    const bannerInputRef = useRef();
    const coverInputRef = useRef();
    const logoInputRef = useRef();


    // Fetch all Profession Category when component mounts
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    "admin/all-business-category",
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

    const fetchSubCategory = async (id) => {
        try {
            const token = sessionStorage.getItem("token");

            const response = await axios.get(
                `admin/all-business-subcategory/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAllBusinessSubCategory(response.data.data || []);

        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch subcategory");
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("business_name", businessName);
            formData.append("business_url", businessUrl);
            formData.append("business_address", businessAddress);
            formData.append("business_feature", businessfeature);
            formData.append("business_map", businessmap);
            formData.append("business_overview", businessoverview);
            formData.append("business_meta_title", businessMetaTitle);
            formData.append("business_meta_description", businessMetaDescription);
            formData.append("business_category_id", selectedcategoryId);
            formData.append("business_subcategory_id", selectedSubCategoryId);
            formData.append("business_banner_image", bannerImage);
            formData.append("business_image", coverImage);
            formData.append("business_logo", logoImage);
            formData.append("business_open_houre", openhoure);
            formData.append("business_contact_number", contactnumber);
            formData.append("business_abn_number", abnnumber);
            formData.append("web_site_url", websiteurl);
            formData.append("city_name", cityname);
            formData.append("facebook_link", facebooklink);
            formData.append("instagram_link", instagramlink);
            formData.append("tiktok_link", tiktoklink);
            formData.append("youtube_link", youtubelink);
            formData.append("whatsapp_link", whatsapplink);


            const response = await axios.post(
                "admin/add-business",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            setBusinessName('');
            setBusinesUrl('');
            setBusinessFeature('');
            setBusinessAddress('');
            setBusinessMap('');
            setBannerImage(null);
            setCoverImage(null);
            setLogoImage(null);
            setBusinessMetaTitle('');
            setBusinessMetaDescription('');
            setBusinessOverview('');
            setSelectedCategoryId('');
            setFacebooklink('');
            setInstagramlink('');
            setTiktoklink('');
            setYoutubelinke('');
            setWhatsapplink('');

            if (bannerInputRef.current) bannerInputRef.current.value = "";
            if (coverInputRef.current) coverInputRef.current.value = "";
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

                                        <h5 className="mb-0 fw-bold">Add New Business</h5>

                                        <Link href="/admin/business/allbusiness">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Business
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
                                                            <label className='mb-1' htmlFor="">Select Business Category</label><br />
                                                            <select
                                                                className="form-control"
                                                                value={selectedcategoryId}
                                                                onChange={(e) => {

                                                                    const id = e.target.value;

                                                                    setSelectedCategoryId(id);

                                                                    // reset subcategory
                                                                    setSelectedSubCategoryId('');
                                                                    setAllBusinessSubCategory([]);

                                                                    // fetch subcategory
                                                                    if (id) {
                                                                        fetchSubCategory(id);
                                                                    }
                                                                }}
                                                            >
                                                                <option value="">== Select Business Category ==</option>
                                                                {categorys.map((category) => (
                                                                    <option key={category.business_category_id} value={category.business_category_id}>
                                                                        {category.business_category_name || category.business_category_name || `Page ${category.business_category_id}`}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">

                                                            <label className='mb-1'>
                                                                Select Business SubCategory
                                                            </label>

                                                            <select
                                                                className="form-control"
                                                                value={selectedSubCategoryId}
                                                                onChange={(e) => setSelectedSubCategoryId(e.target.value)}
                                                            >

                                                                <option value="">
                                                                    == Select SubCategory ==
                                                                </option>

                                                                {allBusinessSubCategory.map((sub) => (
                                                                    <option
                                                                        key={sub.business_subcategory_id}
                                                                        value={sub.business_subcategory_id}
                                                                    >
                                                                        {sub.business_subcategory_name}
                                                                    </option>
                                                                ))}

                                                            </select>

                                                        </div>
                                                        {/* City Name  */}
                                                        <div className="col-md-4 mb-3 form">

                                                            <label className="mb-1">
                                                                Select City
                                                            </label>

                                                            <select
                                                                className="form-control"
                                                                value={cityname}
                                                                onChange={(e) => setCityName(e.target.value)}
                                                            >
                                                                <option value="">Select City</option>

                                                                <option value="Darwin">Darwin</option>
                                                                <option value="Palmerston">Palmerston</option>
                                                                <option value="Alice Springs">Alice Springs</option>

                                                            </select>

                                                        </div>
                                                        {/* Name  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Name</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Name' value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
                                                        </div>

                                                        {/*  Url  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Url</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter  Url' value={businessUrl} onChange={(e) => setBusinesUrl(e.target.value)} />
                                                        </div>

                                                        {/* Contact Number  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Contact Number</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Contact Number' value={contactnumber} onChange={(e) => setContactNumber(e.target.value)} />
                                                        </div>
                                                        {/* Business Time  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Time</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Time' value={openhoure} onChange={(e) => setOpenHoure(e.target.value)} />
                                                        </div>


                                                        {/* Banner Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Banner Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="business_banner_image"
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
                                                                name="business_image"
                                                                className='form-control'
                                                                ref={coverInputRef}
                                                                onChange={(e) => setCoverImage(e.target.files[0])}
                                                            />
                                                        </div>

                                                        {/* Blog Cover Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Logo</label><br />
                                                            <input
                                                                type="file"
                                                                name="business_logo"
                                                                className='form-control'
                                                                ref={logoInputRef}
                                                                onChange={(e) => setLogoImage(e.target.files[0])}
                                                            />
                                                        </div>



                                                        {/* Location  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Address</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Address' value={businessAddress} onChange={(e) => setBusinessAddress(e.target.value)} />
                                                        </div>

                                                        {/* Location  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Web Site URL</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Web Site URL' value={websiteurl} onChange={(e) => setWebsiteUrl(e.target.value)} />
                                                        </div>
                                                        {/* Location  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">ABN Number</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter ABN Number' value={abnnumber} onChange={(e) => setaAbnNumber(e.target.value)} />
                                                        </div>
                                                        {/* Fees  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Feature</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Feature' value={businessfeature} onChange={(e) => setBusinessFeature(e.target.value)} />
                                                        </div>

                                                        {/* Map  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Map</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Map' value={businessmap} onChange={(e) => setBusinessMap(e.target.value)} />
                                                        </div>

                                                        {/* Meta Title  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Meta Title' value={businessMetaTitle} onChange={(e) => setBusinessMetaTitle(e.target.value)} />
                                                        </div>

                                                        {/*  Meta Description  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Description</label><br />
                                                            <textarea
                                                                className="form-control" setProfessionLocaton
                                                                placeholder="Enter Meta Description"
                                                                value={businessMetaDescription}
                                                                onChange={(e) => setBusinessMetaDescription(e.target.value)}
                                                                style={{ height: "100px", width: "100%" }}
                                                            ></textarea>
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">facebook_link</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Time' value={facebooklink} onChange={(e) => setFacebooklink(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">instagram_link</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Time' value={instagramlink} onChange={(e) => setInstagramlink(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">tiktok_link</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Time' value={tiktoklink} onChange={(e) => setTiktoklink(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">youtube_link</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Time' value={youtubelink} onChange={(e) => setYoutubelinke(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">whatsapp_link</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Time' value={whatsapplink} onChange={(e) => setWhatsapplink(e.target.value)} />
                                                        </div>

                                                        {/* Overview  */}
                                                        <div className="col-md-12 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Overview</label><br />

                                                            <div >

                                                                <Editor
                                                                    data={businessoverview || ""}
                                                                    onChange={(event, editor) => {
                                                                        setBusinessOverview(editor.getData());
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Business</button>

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
