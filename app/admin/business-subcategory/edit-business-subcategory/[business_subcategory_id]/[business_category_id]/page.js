"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../../Header';
import Navigation from '../../../../Navigation';
import '../../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';
import dynamic from "next/dynamic";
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
    const [subcategoryName, setSubCategoryName] = useState();
    const [subcategoryurl, setSubCategoryUrl] = useState();
    const [sequence, setSequence] = useState();
    const [subcategoryImage, setSubCategoryImage] = useState(null);
    const [existingsubcategoryImage, setExistingSubcategoryImage] = useState("");
    const { business_category_id, business_subcategory_id } = useParams();
    const [metaTitle, setMetaTitle] = useState();
    const [metadescription, setMetaDescription] = useState();
    const [shortDescription, setShortDescription] = useState();
    const [bottomDescription, setBottomDescription] = useState();


    // Fetch banner details by ID
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-business-subcategory/${business_subcategory_id}/${business_category_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setSubCategoryName(data.business_subcategory_name);
                setSubCategoryUrl(data.business_subcategory_url);
                setSequence(data.sequence);
                setExistingSubcategoryImage(data.business_subcategory_image);
                setMetaTitle(data.business_subcategory_meta_title);
                setMetaDescription(data.business_subcategory_meta_description);
                setBottomDescription(data.business_subcategory_bottom_contant);
                setShortDescription(data.business_subcategory_short_description);


            } catch (error) {
                toast.error("Failed to fetch Business SubCategory details");
            }
        };

        if (business_subcategory_id) fetchCategory();
    }, [business_subcategory_id]);

    const handleBannerImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setSubCategoryImage(e.target.files[0]);
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("business_subcategory_name", subcategoryName);
            formData.append("business_subcategory_url", subcategoryurl);
            formData.append("sequence", sequence);
            formData.append("business_subcategory_meta_title", metaTitle);
            formData.append("business_subcategory_meta_description", metadescription);
            formData.append("business_subcategory_bottom_contant", bottomDescription);
            formData.append("business_subcategory_short_description", shortDescription);

            if (subcategoryImage) {
                formData.append("business_subcategory_image", subcategoryImage);
            }

            const response = await axios.post(
                `admin/update-business-subcategory/${business_subcategory_id}`,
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
            toast.error(error.response?.data?.message || "Failed to update Business Subcategory");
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
                        {/* <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                            <h1 className="h2 text-white">Edit Business Category</h1>
                        </div> */}

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Business SubCategory</h5>
                                        <Link href={`/admin/business-subcategory/all-business-subcatefgory/${business_category_id}`}>
                                            <button className="btn btn-primary btn-lg px-3">- All Business SubCategory</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>


                                            {/* Blog Title  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Nmae</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Name' value={subcategoryName} onChange={(e) => setSubCategoryName(e.target.value)} />
                                            </div>
                                            {/* Blog Url  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Url</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter  Url' value={subcategoryurl} onChange={(e) => setSubCategoryUrl(e.target.value)} />
                                            </div>

                                            {/* Blog Banner Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="business_subcategory_image"
                                                    onChange={handleBannerImageChange}
                                                    accept="image/*"
                                                />
                                                {existingsubcategoryImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/subcategory/${existingsubcategoryImage}`}
                                                            alt={subcategoryName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Sequence</label><br />
                                                <input type="number" name="" className='form-control' placeholder='Enter Sequence' value={sequence} onChange={(e) => setSequence(e.target.value)} />
                                            </div>

                                            <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Short Description</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Short Description' value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} />
                                                        </div>

                                                         {/* Meta Title   */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Meta Title' value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} />
                                                        </div>

                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Description</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Meta Description' value={metadescription} onChange={(e) => setMetaDescription(e.target.value)} />
                                                        </div>

                                                        <div className="col-md-12 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Bottom Description</label><br />

                                                            <div style={{ minHeight: "400px" }}>

                                                                <Editor
                                                                    data={bottomDescription || ""}
                                                                    onChange={(event, editor) => {
                                                                        setBottomDescription(editor.getData());
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>


                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Business SubCategory</button>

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