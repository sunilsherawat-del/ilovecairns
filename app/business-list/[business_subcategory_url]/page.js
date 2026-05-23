"use client";

import React, { useEffect, useState } from "react";
import Navigation from "../../Navigation";
import Footer from "../../Footer";
import Aosinit from "../../AOSInit";
import Toplink from "../../Links";
import useAxiosInstances from "@/config/axios.config";
import { useParams } from "next/navigation";
import Link from "next/link";

const Page = () => {

    const { business_subcategory_url } = useParams();

    const { axios } = useAxiosInstances();

    const [subcategoryName, setSubCategoryName] = useState("");
    const [subcategorybottom, setSubCategoryBottom] = useState("");

    const [allBusiness, setBusiness] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!business_subcategory_url) return;

        const fetchSubCategory = async () => {

            try {

                setLoading(true);
                setError("");

                // Subcategory Detail API
                const response = await axios.get(
                    `/front/subcategory-detail/${business_subcategory_url}`
                );

                const data = response?.data?.data;

                if (!data) {
                    setError("Subcategory not found");
                    return;
                }

                setSubCategoryName(
                    data.business_subcategory_name || ""
                );
                setSubCategoryBottom(data.business_subcategory_bottom_contant || "")
                // Business List API
                if (data.business_subcategory_id) {

                    const businessRes = await axios.get(
                        `/front/subcategory-business/${data.business_subcategory_id}`
                    );

                    setBusiness(
                        businessRes?.data?.data || []
                    );
                }

            } catch (error) {

                console.error("API Error:", error);

                setError(
                    error?.response?.data?.message ||
                    "Something went wrong"
                );

            } finally {

                setLoading(false);
            }
        };

        fetchSubCategory();

    }, [business_subcategory_url, axios]);

    return (
        <>

            <Toplink />
            <Aosinit />
            <Navigation />

            {/* Banner Section */}
            <section
                className="inner-banner"
                style={{
                    background:
                        "url(/image/profession-listing.png) no-repeat center center / cover",
                }}
            >
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center">

                            <nav aria-label="breadcrumb">

                                <ol className="breadcrumb justify-content-center">

                                    <li className="breadcrumb-item">
                                        <Link href="/">
                                            Home
                                        </Link>
                                    </li>

                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        {subcategoryName || "Business"}
                                    </li>

                                </ol>

                            </nav>

                            <h1>
                                {subcategoryName
                                    ? `${subcategoryName} Business`
                                    : "Loading..."}
                            </h1>

                        </div>
                    </div>
                </div>
            </section>

            <div className="inner-shadow" />

            {/* Business Listing */}
            <section className="profession-listing mt-40">

                <div className="container">

                    {/* Loading */}
                    {loading && (
                        <div className="text-center py-5">
                            <h5>Loading...</h5>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="text-center py-5">
                            <h5 className="text-danger">
                                {error}
                            </h5>
                        </div>
                    )}

                    {/* Data */}
                    {!loading && !error && (

                        <div className="row">

                            <div className="col-12">

                                <div className="professions-bx my-40">

                                    <div className="professions-title d-flex align-items-center justify-content-between mb-40">

                                        <h3>
                                            {subcategoryName} Business
                                        </h3>

                                    </div>

                                    <div className="professions-list">

                                        <div className="row g-3 row-gap-2">

                                            {allBusiness.length > 0 ? (

                                                allBusiness.map((business) => (

                                                    <div
                                                        className="col-6 col-sm-4 col-md-4 col-lg-3 col-xl-2"
                                                        key={business.business_id}
                                                    >

                                                        <Link
                                                            href={`/business/${business.business_url}`}
                                                        >

                                                            <div className="card card-bx businesses-card border-0">

                                                                <div className="img-card rounded-5">

                                                                    <img
                                                                        src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${business.business_image}`}
                                                                        alt={
                                                                            business.business_name
                                                                        }
                                                                        className="img-fluid"
                                                                        loading="lazy"
                                                                    />

                                                                </div>

                                                                <div className="businesses-caption">

                                                                    <h6>
                                                                        {business.business_name}
                                                                    </h6>

                                                                </div>

                                                            </div>

                                                        </Link>

                                                    </div>
                                                ))

                                            ) : (

                                                <div className="text-center py-5">

                                                    <h5>
                                                        No Business Found
                                                    </h5>

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    )}
                    
                    <div className="row">
                        <div className="col-12" dangerouslySetInnerHTML={{ __html: subcategorybottom }}>

                        </div>
                    </div>

                </div>

            </section>
                    
            <Footer />

        </>
    );
};

export default Page;