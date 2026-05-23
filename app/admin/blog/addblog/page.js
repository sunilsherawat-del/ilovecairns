"use client";
import dynamic from 'next/dynamic';
import React, { useState, useRef } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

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
    const [blogtitle, setBlogTitle] = useState();
    const [blogurl, setBlogUrl] = useState();
    const [blogauthor, setBlogAuthor] = useState();
    const [blogmetatitle, setBlogMetaTitle] = useState();
    const [blogmetadescription, setMetaDescription] = useState();
    const [shortescription, setShortDescription] = useState();
    const [bannerImage, setBannerImage] = useState(null);
    const [coverImage, setCoverImage] = useState(null);
    const [blogdescription, setBlogDescription] = useState();
    const bannerInputRef = useRef();
    const coverInputRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("blog_title", blogtitle);
            formData.append("blog_url", blogurl);
            formData.append("blog_author", blogauthor);
            formData.append("meta_title", blogmetatitle);
            formData.append("meta_description", blogmetadescription);
            formData.append("short_description", shortescription);
            formData.append("blog_description", blogdescription);
            formData.append("blogbanner_image", bannerImage);
            formData.append("cover_image", coverImage);

            const response = await axios.post(
                "admin/add-blog",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success(response.data.message);

            setBlogTitle('');
            setBlogUrl('');
            setBlogAuthor('');
            setBlogMetaTitle('');
            setBlogDescription('');
            setBannerImage(null);
            setCoverImage(null);
            setMetaDescription('');
            setShortDescription('');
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
                       

                        <div className="container-fluid mt-4">
                            <div className="row">

                                <div className="card card_main shadow-sm border-0 ">

                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">Add New Blog</h5>

                                        <Link href="/admin/blog/allblog">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Blog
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
                                                            <label className='mb-1' htmlFor="">Blog Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Blog Title' value={blogtitle} onChange={(e) => setBlogTitle(e.target.value)} />
                                                        </div>
                                                        {/* Blog Url  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Blog Url</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Blog Url' value={blogurl} onChange={(e) => setBlogUrl(e.target.value)} />
                                                        </div>
                                                          {/* Blog Author  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Blog Author</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Blog Author' value={blogauthor} onChange={(e) => setBlogAuthor(e.target.value)} />
                                                        </div>


                                                        {/* Blog Banner Image  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Banner Image</label><br />
                                                            <input
                                                                type="file"
                                                                name="blogbanner_image"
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
                                                                name="cover_image"
                                                                className='form-control'
                                                                ref={coverInputRef}
                                                                onChange={(e) => setCoverImage(e.target.files[0])}
                                                            />
                                                        </div>
                                                        {/* Blog Meta Title  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Blog Meta Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Meta Title' value={blogmetatitle} onChange={(e) => setBlogMetaTitle(e.target.value)} />
                                                        </div>
                                                        {/* Blog Meta Description  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Description</label><br />
                                                            <textarea
                                                                className="form-control"
                                                                placeholder="Enter Meta Description"
                                                                value={blogmetadescription}
                                                                onChange={(e) => setMetaDescription(e.target.value)}
                                                                style={{ height: "100px", width: "100%" }}
                                                            ></textarea>
                                                        </div>

                                                        {/* Blog Short Description  */}
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Short Description</label><br />
                                                            <textarea
                                                                className="form-control"
                                                                placeholder="Enter Meta Description"
                                                                value={shortescription}
                                                                onChange={(e) => setShortDescription(e.target.value)}
                                                                style={{ height: "100px", width: "100%" }}
                                                            ></textarea>
                                                        </div>
                                                        <div className="col-md-12 mb-3 form">
                                                            <label className='mb-1'>Blog Description</label>

                                                            <div style={{ minHeight: "400px" }}>

                                                                <Editor
                                                                    data={blogdescription || ""}
                                                                    onChange={(event, editor) => {
                                                                        setBlogDescription(editor.getData());
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>


                                                    </div>
                                                </div>

                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Blog</button>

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
