"use client";
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import Header from '../../../Header';
import Navigation from '../../../Navigation';
import '../../../assets/base.css';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
    const [toogle, setToggle] = useState(false);
        
            const handleToggle = () => {
                setToggle((prev) => !prev);
            };
    const [amenitiesName, setAmenitiesName] = useState();
    const [sequence, setSequence] = useState();
    const [amenitiesImage, setAmenitiesImage] = useState(null);
    const [existingAmenitiesImage, setExistingAmenitiesImage] = useState("");
    const { amenities_id } = useParams();



    // Fetch banner details by ID
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const token = sessionStorage.getItem("token");
                const response = await axios.get(
                    `admin/detail-amenities/${amenities_id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const data = response.data.data;
                setAmenitiesName(data.amenities_name);
                setSequence(data.sequence);
                setExistingAmenitiesImage(data.amenities_image);

            } catch (error) {
                toast.error("Failed to fetch Amenities details");
            }
        };

        if (amenities_id) fetchCategory();
    }, [amenities_id]);

    const handleAmenitiesImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setAmenitiesImage(e.target.files[0]);
        }
    };



    const handleSubmit = async (e) => {
        e.preventDefault();


        try {
            const token = sessionStorage.getItem("token");

            const formData = new FormData();
            formData.append("amenities_name", amenitiesName);
            formData.append("sequence", sequence);

            if (amenitiesImage) {
                formData.append("amenities_image", amenitiesImage);
            }

            const response = await axios.post(
                `admin/update-amenities/${amenities_id}`,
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
            toast.error(error.response?.data?.message || "Failed to update amenities");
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
                                        <h5 className="mb-0 fw-bold">Edit Amenities</h5>
                                        <Link href={`/admin/amenities/allamenities`}>
                                            <button className="btn btn-primary btn-lg px-3">- All Amenities</button>
                                        </Link>
                                    </div>

                                    <div className="card-body">
                                        <form onSubmit={handleSubmit} className='row'>


                                            {/* Blog Title  */}
                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Nmae</label><br />
                                                <input type="text" name="" className='form-control' placeholder='Enter Name' value={amenitiesName} onChange={(e) => setAmenitiesName(e.target.value)} />
                                            </div>

                                            {/* Blog Banner Image  */}
                                            <div className="col-md-4 mb-3">
                                                <label className="form-label">Image</label>
                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    name="amenities_image"
                                                    onChange={handleAmenitiesImageChange}
                                                    accept="image/*"
                                                />
                                                {existingAmenitiesImage && (
                                                    <div className="mt-2">
                                                        <p>Existing Image:</p>
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/amenities/${existingAmenitiesImage}`}
                                                            alt={amenitiesName}
                                                            style={{ width: "150px", borderRadius: "4px" }}
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="col-md-4 mb-3 form">
                                                <label className='mb-1' htmlFor="">Sequence</label><br />
                                                <input type="number" name="" className='form-control' placeholder='Enter Sequence' value={sequence} onChange={(e) => setSequence(e.target.value)} />
                                            </div>


                                            <div className="col-md-12 text-center">

                                                <button type="submit" className="btn btn-success mt-3">Update Amenities</button>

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