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
    const [blogtitle, setBlogTitle] = useState();
    const [blogurl, setBlogUrl] = useState();
    const [blogauthor, setBlogAuthor] = useState();
    const [blogmetatitle, setBlogMetaTitle] = useState();
    const [blogmetadescription, setMetaDescription] = useState();
    const [shortescription, setShortDescription] = useState();
    const [bannerImage, setBannerImage] = useState(null);
    const [existingbannerImage, setExistingBannerImage] = useState("");
    const [existingcoverImage, setExistingCoverImage] = useState("");
    const [coverImage, setCoverImage] = useState(null);
    const [blogdescription, setBlogDescription] = useState();

    const { blog_id } = useParams();


    // Fetch banner details by ID
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-blog/${blog_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setBlogTitle(data.blog_title);
                setBlogUrl(data.blog_url);
                setBlogAuthor(data.blog_author);
                setBlogMetaTitle(data.meta_title);
                setBlogDescription(data.blog_description);
                setExistingBannerImage(data.banner_image);
                setExistingCoverImage(data.cover_image);
                setMetaDescription(data.meta_description);
                setShortDescription(data.short_description);

            } catch (error) {
                toast.error("Failed to fetch blog details");
            }
        };

        if (blog_id) fetchBlog();
    }, [blog_id]);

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
            formData.append("blog_title", blogtitle);
            formData.append("blog_url", blogurl);
            formData.append("blog_author", blogauthor);
            formData.append("meta_title", blogmetatitle);
            formData.append("meta_description", blogmetadescription);
            formData.append("short_description", shortescription);
            formData.append("blog_description", blogdescription);
            if (bannerImage) {
                formData.append("blogbanner_image", bannerImage);
            }

            if (coverImage) {
                formData.append("cover_image", coverImage);
            }

            const response = await axios.post(
                `admin/update-blog/${blog_id}`,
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

                        <div className="container-fluid mt-4">
                            <div className="">
                                <div className="card card_main shadow-sm border-0">
                                    <div className="card-header d-flex justify-content-between align-items-center">
                                        <h5 className="mb-0 fw-bold">Edit Blog</h5>
                                        <Link href="/admin/blog/allblog">
                                            <button className="btn btn-primary btn-lg px-3">- All Blogs</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>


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
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/banner/${existingbannerImage}`}
                                                            alt={blogtitle}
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
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/cover/${existingcoverImage}`}
                                                            alt={blogtitle}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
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
                                            {/* Blog Description  */}
                                            <div className="col-md-12 mb-3 form">
                                                <label className='mb-1'>Blog Description</label>

                                                <CKEditor
                                                    editor={ClassicEditor}
                                                    data={blogdescription || ""}
                                                    onChange={(event, editor) => {
                                                        const data = editor.getData();
                                                        setBlogDescription(data);
                                                    }}
                                                />
                                            </div>

                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Blog</button>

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