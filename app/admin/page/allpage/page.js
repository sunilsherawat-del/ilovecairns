"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../Header'
import Navigation from '../../Navigation'
import '../../assets/base.css'
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';

function page() {
    const { axios } = useAxiosInstances();

    const [toogle, setToggle] = useState(false);
      
        const handleToggle = () => {
          setToggle((prev) => !prev);
        };
  
  const [allPage, setAllpage] = useState([])
  const [loading, setLoading] = useState(true);
  
  
  const pagelist = async () => {
    try {
      const token =sessionStorage.getItem(('token'));
      console.log("TOKEN:", token);
      const response = await axios.get('admin/all-page',{
          headers: {
              Authorization: `Bearer ${token}`
          }
      });
      setAllpage(response.data.data);

      setLoading(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fatch page");
      setLoading(false);

    }
  }

  useEffect(() => {
    pagelist();
  }, []);
  const handledelete=async(page_id)=>{
    try {
       const token = sessionStorage.getItem("token");
      const response = await axios.post(`admin/delete-page/${page_id}`,
  {}, // empty body
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);
      toast.success(response.data.message);
      setAllpage(prev => prev.filter(page => page.page_id !== page_id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete page");
    }
  }
  return (
      <div className="container-scroller">
        {/* partial:../../partials/_navbar.html */}
        <Header handleToggle={handleToggle}/><ToastContainer position="top-right" autoClose={3000} />
        {/* partial */}
        <div className="container-fluid page-body-wrapper">
          {/* partial:../../partials/_sidebar.html */}
          <Navigation  toogle={toogle}/>
          
          <div  className="main-panel">
              <main>

                <div className="container-fluid mt-4">
                  <div className="row">

                    <div className="card card_main shadow-sm border-0 ">

                      {/* Header */}
                      <div className="card-header  d-flex justify-content-between align-items-center">

                        <h5 className="mb-0 fw-bold">All Pages</h5>

                        <Link href="/admin/page/addpage">
                          <button className="btn btn-primary btn-lg px-3">
                            + Add New Page
                          </button>
                        </Link>

                      </div>

                      {/* Body */}
                      <div className="card-body">

                        {loading ? (
                          <div className="text-center p-4">
                            <div className="spinner-border text-primary"></div>
                            <p className="mt-2">Loading...</p>
                          </div>
                        ) : (

                          <div className="table-responsive">

                            <table className="table table-hover align-middle text-center">

                              <thead className="table-dark">
                                <tr>
                                  <th style={{ width: "80px" }}>S No.</th>
                                  <th>Name</th>
                                  <th>URL</th>
                                  <th>Title</th>
                                  <th>Sequence</th>
                                  <th style={{ width: "200px" }}>Action</th>
                                </tr>
                              </thead>

                              <tbody>

                                {allPage.map((page, index) => (
                                  <tr key={page.page_id}>
                                    <td>{index + 1}</td>
                                    <td className="fw-semibold">{page.page_name}</td>
                                    <td className="fw-semibold">{page.page_url}</td>
                                    <td>{page.page_title}</td>
                                    <td>{page.sequence}</td>

                                    <td>
                                      <div className="d-flex gap-2 justify-content-center">

                                        <Link
                                          href={`/admin/page/editpage/${page.page_id}`}
                                          className="btn btn-sm btn-edit"
                                        >
                                          Edit
                                        </Link>

                                        <button className="btn btn-sm btn-danger" onClick={() => handledelete(page.page_id)}>
                                          Delete
                                        </button>

                                      </div>
                                    </td>
                                  </tr>
                                ))}

                              </tbody>

                            </table>

                          </div>

                        )}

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
