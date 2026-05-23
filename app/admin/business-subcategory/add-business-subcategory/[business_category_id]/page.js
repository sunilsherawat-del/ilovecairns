"use client";
import React, { useState, useRef } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header'
import Navigation from '../../../Navigation'
import '../../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';
import dynamic from "next/dynamic";
import { useParams } from 'next/navigation';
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
    const { business_category_id } = useParams();
    const [toogle, setToggle] = useState(false);
        
            const handleToggle = () => {
                setToggle((prev) => !prev);
            };
    const [subcategoryname, setSubCategoryName] = useState('');
    const [subcategoryurl, setSubCategorUrl] = useState('');
    const [sequence, setSequence] = useState('');
    const [subCategoryImage, setSubCategoryImage] = useState(null);
    const [metaTitle, setMetaTitle] = useState('');
    const [metadescription, setMetaDescription] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [bottomDescription, setBottomDescription] = useState('');

    const subcategoryInputRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("business_subcategory_name", subcategoryname);
            formData.append("business_category_id",business_category_id);
            formData.append("business_subcategory_url", subcategoryurl);
            formData.append("sequence", sequence);
            formData.append("business_subcategory_image", subCategoryImage);
            formData.append("business_subcategory_meta_title", metaTitle);
            formData.append("business_subcategory_meta_description", metadescription);
            formData.append("business_subcategory_bottom_contant", bottomDescription);
            formData.append("business_subcategory_short_description", shortDescription);


            const response = await axios.post(
                `admin/add-business-subcategory/${business_category_id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            setSubCategoryName('');
            setSubCategorUrl('');
            setSequence('');
            setMetaTitle('');
            setMetaDescription('');
            setShortDescription('');
            setBottomDescription('');
            setSubCategoryImage(null);
            if (subcategoryInputRef.current) subcategoryInputRef.current.value = "";
        } catch (error) {
            toast.error(error.response?.data?.message );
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

                                        <h5 className="mb-0 fw-bold">Add New Business SubCategory</h5>

                                        <Link href={`/admin/business-subcategory/all-business-subcatefgory/${business_category_id}`}>
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Business SubCategory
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
                                                            <input type="text" name="" className='form-control' placeholder='Enter Name' value={subcategoryname} onChange={(e) => setSubCategoryName(e.target.value)} />
                                                        </div>
                                                        {/* Blog Url  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Url</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Url' value={subcategoryurl} onChange={(e) => setSubCategorUrl(e.target.value)} />
                                                        </div>

                                                        {/* Blog Banner Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="business_subcategory_image"
                                                                className='form-control'
                                                                ref={subcategoryInputRef}
                                                                onChange={(e) => setSubCategoryImage(e.target.files[0])}
                                                            />
                                                        </div>
                                                         {/* Sequence  */}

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

                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">
                                                    <button type="submit" className="btn btn-success mt-3">Add Business SubCategory</button>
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
