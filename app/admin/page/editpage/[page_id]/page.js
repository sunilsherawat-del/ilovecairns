"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header'
import Navigation from '../../../Navigation'
import '../../../assets/base.css'
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

    const [pagename, setPageName] = useState("");
    const [pagetitle, setPageTitle] = useState("");
    const [pageurl, setPageUrl] = useState("");
    const [pagedescription, setPageDescription] = useState("");
    const [metatitle, setMetaTitle] = useState("");
    const [metadescription, setMetaDescription] = useState("");
    const [sequence, setSequence] = useState("");
    const { page_id } = useParams();

    useEffect(() => {
        const fetchPage = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-page/${page_id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
                );
                setPageName(response.data.data.page_name);
                setPageTitle(response.data.data.page_title);
                setPageUrl(response.data.data.page_url);
                setPageDescription(response.data.data.page_description);
                setMetaTitle(response.data.data.meta_title);
                setMetaDescription(response.data.data.meta_description);
                setSequence(response.data.data.sequence);

            } catch (error) {
                console.error(error);
            }
        };

        if (page_id) {
            fetchPage();
        }
    }, [page_id]);
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const response = await axios.post(
                `admin/edit-page/${page_id}`,
                {
                    page_id: page_id,
                    page_name: pagename,
                    page_title: pagetitle,
                    page_url: createSlug(pagename),
                    page_description: pagedescription,
                    meta_title: metatitle,
                    meta_description: metadescription,
                    sequence: sequence,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success(response.data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        }
    };
    const createSlug = (text = "") => {
        return text
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-");
    };

    return (
        <div className="container-scroller">
            {/* partial:../../partials/_navbar.html */}
            <Header />
            {/* partial */}
            <div className="container-fluid page-body-wrapper">
                {/* partial:../../partials/_sidebar.html */}
                <Navigation />

                <div className="main-panel">
                    <main>
                        <div className="container-fluid mt-4">
                            <div className="row">

                                <div className="card card_main shadow-sm border-0 ">

                                    {/* Header */}
                                    <div className="card-header  d-flex justify-content-between align-items-center">

                                        <h5 className="mb-0 fw-bold">Edit Pages</h5>

                                        <Link href="/admin/page/allpage">
                                            <button className="btn btn-primary btn-lg px-3">
                                                - All Page
                                            </button>
                                        </Link>

                                    </div>

                                    {/* Body */}
                                    <div className="card-body">



                                        <div className="table-responsive">

                                            <form onSubmit={handleSubmit} >
                                                <div className='container '>
                                                    <div className="row">

                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Name</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Page Name' value={pagename} onChange={(e) => setPageName(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">URL</label><br />
                                                            <input
                                                                type="text"
                                                                className='form-control'
                                                                placeholder='Page URL will be generated automatically'
                                                                value={createSlug(pagename)}
                                                                disabled
                                                            />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Page Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Page Title' value={pagetitle} onChange={(e) => setPageTitle(e.target.value)} />
                                                        </div>

                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Title</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Meta Title' value={metatitle} onChange={(e) => setMetaTitle(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Meta Description</label><br />
                                                            <input type="text" name="" className='form-control' placeholder='Enter Meta Description' value={metadescription} onChange={(e) => setMetaDescription(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-4 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Sequence</label><br />
                                                            <input type="number" name="" className='form-control' placeholder='Enter Sequence' value={sequence} onChange={(e) => setSequence(e.target.value)} />
                                                        </div>
                                                        <div className="col-md-12 mb-3 form">
                                                            <label className='mb-1' htmlFor="">Page Description</label><br />

                                                            <CKEditor
                                                                editor={ClassicEditor}
                                                                data={pagedescription || ""}
                                                                onChange={(event, editor) => {
                                                                    const data = editor.getData();
                                                                    setPageDescription(data);
                                                                }}
                                                            />
                                                        </div>


                                                    </div>
                                                </div>


                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Update Page</button>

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
