"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header';
import Navigation from '../../../Navigation';
import '../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

    const [toogle, setToggle] = useState(false);

    const handleToggle = () => {
        setToggle((prev) => !prev);
    };
    const [businessName, setBusinessName] = useState();
    const [businessUrl, setBusinesUrl] = useState();
    const [businessAddress, setBusinessAddress] = useState();
    const [businessfeature, setBusinessFeature] = useState();
    const [businessmap, setBusinessMap] = useState();
    const [businessoverview, setBusinessOverview] = useState();
    const [businessMetaTitle, setBusinessMetaTitle] = useState();
    const [businessMetaDescription, setBusinessMetaDescription] = useState();
    const [openhoure, setOpenHoure] = useState();
    const [contactnumber, setContactNumber] = useState();
    const [abnnumber, setaAbnNumber] = useState();
    const [websiteurl, setWebsiteUrl] = useState();
    const [cityname, setCityName] = useState();

    const [facebooklink, setFacebooklink] = useState();
    const [instagramlink, setInstagramlink] = useState();
    const [tiktoklink, setTiktoklink] = useState();
    const [youtubelink, setYoutubelinke] = useState();
    const [whatsapplink, setWhatsapplink] = useState();


    const [bannerImage, setBannerImage] = useState(null);
    const [logoImage, setLogoImage] = useState(null);
    const [existingbannerImage, setExistingBannerImage] = useState("");
    const [existingcoverImage, setExistingCoverImage] = useState("");
    const [existinglogoImage, setExistingLogoImage] = useState("");
    const [coverImage, setCoverImage] = useState(null);
    const [businessCategory, setBusinessCategory] = useState([]);
    const [selectedBusinessCategoryId, setSelectedBusinessCategoryId] = useState("");
    const [allBusinessSubCategory, setAllBusinessSubCategory] = useState([]);
    const [selectedBusinessSubCategoryId, setSelectedBusinessSubCategoryId] = useState("");
    const { business_id } = useParams();


    // Fetch all Buusiness Category for dropdown
    useEffect(() => {
        const fetchPages = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get("admin/all-business-category", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setBusinessCategory(response.data.data || []);
            } catch (error) {
                toast.error("Failed to fetch Category");
            }
        };
        fetchPages();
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
            toast.error("Failed to fetch subcategory");
        }
    };

    // Fetch banner details by ID
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-business/${business_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setBusinessName(data.business_name);
                setBusinesUrl(data.business_url);
                setBusinessMetaTitle(data.business_meta_title);
                setBusinessMetaDescription(data.business_meta_description);
                setExistingBannerImage(data.business_banner_image);
                setExistingCoverImage(data.business_image);
                setExistingLogoImage(data.business_logo);
                setBusinessFeature(data.business_feature);
                setBusinessMap(data.business_map);
                setBusinessAddress(data.business_address);
                setBusinessOverview(data.business_overview);
                setOpenHoure(data.business_open_houre);
                setContactNumber(data.business_contact_number);
                setaAbnNumber(data.business_abn_number);
                setWebsiteUrl(data.web_site_url);
                setCityName(data.city_name);
                setFacebooklink(data.facebook_link);
                setInstagramlink(data.instagram_link);
                setTiktoklink(data.tiktok_link);
                setYoutubelinke(data.youtube_link);
                setWhatsapplink(data.whatsapp_link);
                setSelectedBusinessCategoryId(data.business_category_id);
                setSelectedBusinessSubCategoryId(data.business_subcategory_id);
                fetchSubCategory(data.business_category_id);
            } catch (error) {
                console.log("error=======>", error);

                toast.error("Failed to fetch Business details");
            }
        };

        if (business_id) fetchBlog();
    }, [business_id]);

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

    const handleLogoImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setLogoImage(e.target.files[0]);
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("business_name", businessName);
            formData.append("business_url", businessUrl);
            formData.append("business_meta_title", businessMetaTitle);
            formData.append("business_meta_description", businessMetaDescription);
            formData.append("business_address", businessAddress);
            formData.append("business_feature", businessfeature);
            formData.append("business_map", businessmap);
            formData.append("business_overview", businessoverview);
            formData.append("business_category_id", selectedBusinessCategoryId);
            formData.append("business_subcategory_id", selectedBusinessSubCategoryId);
            formData.append("business_open_houre", openhoure);
            formData.append("business_contact_number", contactnumber);
            formData.append("business_abn_number", abnnumber);
            formData.append("web_site_url", websiteurl);
            formData.append("facebook_link", facebooklink);
            formData.append("instagram_link", instagramlink);
            formData.append("tiktok_link", tiktoklink);
            formData.append("youtube_link", youtubelink);
            formData.append("whatsapp_link", whatsapplink);
            formData.append("city_name", cityname);



            if (bannerImage) {
                formData.append("business_banner_image", bannerImage);
            }

            if (coverImage) {
                formData.append("business_image", coverImage);
            }

            if (logoImage) {
                formData.append("business_logo", logoImage);
            }

            const response = await axios.post(
                `admin/update-business/${business_id}`,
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
            toast.error(error.response?.data?.message || "Failed to update Business");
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
                            <h1 className="h2 text-white">Edit Business</h1>
                        </div>

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Business</h5>
                                        <Link href="/admin/business/allbusiness">
                                            <button className="btn btn-primary btn-lg px-3">- All Business</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>

                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Select Business Caregory</label>
                                                <select
                                                    className="form-control"
                                                    value={selectedBusinessCategoryId || ""}
                                                    onChange={(e) => {
                                                        const id = e.target.value;
                                                        setSelectedBusinessCategoryId(id);

                                                        // reset subcategory
                                                        setSelectedBusinessSubCategoryId("");
                                                        setAllBusinessSubCategory([]);

                                                        if (id) {
                                                            fetchSubCategory(id);
                                                        }
                                                    }}
                                                >
                                                    <option value="">== Select Business Caregory ==</option>
                                                    {businessCategory.map((Category) => (
                                                        <option
                                                            key={Category.business_category_id}
                                                            value={String(Category.business_category_id)}
                                                        >
                                                            {Category.business_category_name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Select Business SubCategory</label>

                                                <select
                                                    className="form-control"
                                                    value={selectedBusinessSubCategoryId}
                                                    onChange={(e) => setSelectedBusinessSubCategoryId(e.target.value)}
                                                >
                                                    <option value="">== Select SubCategory ==</option>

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

                                            {/* Blog Banner Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Banner Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="business_banner_image"
                                                    onChange={handleBannerImageChange}
                                                    accept="image/*"
                                                />
                                                {existingbannerImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/banner/${existingbannerImage}`}
                                                            alt={businessName}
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
                                                    name="business_image"
                                                    onChange={handleCoverImageChange}
                                                    accept="image/*"
                                                />
                                                {existingcoverImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${existingcoverImage}`}
                                                            alt={businessName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Logo Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Logo</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="business_logo"
                                                    onChange={handleLogoImageChange}
                                                    accept="image/*"
                                                />
                                                {existinglogoImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/logo/${existinglogoImage}`}
                                                            alt={businessName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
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
                                                    className="form-control"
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
                                                <CKEditor
                                                    editor={ClassicEditor}
                                                    data={businessoverview || ""}
                                                    onChange={(event, editor) => {
                                                        const data = editor.getData();
                                                        setBusinessOverview(data);
                                                    }}
                                                />
                                            </div>

                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Business</button>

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