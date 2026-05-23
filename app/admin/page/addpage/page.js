"use client";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';

// import { CKEditor } from '@ckeditor/ckeditor5-react';
// import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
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
    const [pagename, setPageName] = useState("");
    const [pagetitle, setPageTitle] = useState("");
    const [pageurl, setPageUrl] = useState("");
    const [pagedescription, setPageDescription] = useState("");
    const [metatitle, setMetaTitle] = useState("");
    const [metadescription, setMetaDescription] = useState("");
    const [sequence, setSequence] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();
        const slug = createSlug(pagename);
        try {
            const token = sessionStorage.getItem("token");
            const response = await axios.post(
                "admin/add-page",
                {
                    page_name: pagename,
                    page_title: pagetitle,
                    page_url: slug,
                    page_description: pagedescription,
                    meta_title: metatitle,
                    meta_description: metadescription,
                    sequence: sequence,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );


            toast.success(response.data.message);
            setPageName(''); setPageTitle(''); setPageUrl(''); setPageDescription(''); setMetaTitle(''); setMetaDescription(''); setSequence('');

        } catch (error) {
            console.log("FULL ERROR =>", error);

            const msg =
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                error.message ||
                "Something went wrong";

            toast.error(msg);
        }
    }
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

                                        <h5 className="mb-0 fw-bold">Add New Pages</h5>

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

                                                            <div style={{ minHeight: "400px" }}>

                                                                <Editor
                                                                    data={pagedescription || ""}
                                                                    onChange={(event, editor) => {
                                                                        setPageDescription(editor.getData());
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>


                                                    </div>
                                                </div>


                                                <div className="col-md-12 text-center">

                                                    <button type="submit" className="btn btn-success mt-3">Add Page</button>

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
