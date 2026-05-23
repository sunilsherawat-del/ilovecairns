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

    const { business_category_url } = useParams();

    const [categoryName, setCategoryName] = useState("");
    const [allsubcategory, setSubcategory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { axios } = useAxiosInstances();

    useEffect(() => {

        if (!business_category_url) return;

        const fetchCategory = async () => {

            try {

                setLoading(true);
                setError("");

                // Category API
                const categoryRes = await axios.get(
                    `/front/category/${business_category_url}`
                );

                const categoryData = categoryRes?.data?.data;

                if (!categoryData) {
                    setError("Category not found");
                    return;
                }

                setCategoryName(categoryData.business_category_name || "");

                // Subcategory API
                if (categoryData.business_category_id) {

                    const subCategoryRes = await axios.get(
                        `/front/subcategory/${categoryData.business_category_id}`
                    );

                    setSubcategory(subCategoryRes?.data?.data || []);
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

        fetchCategory();

    }, [business_category_url, axios]);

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
                                        {categoryName || "Category"}
                                    </li>
                                </ol>
                            </nav>

                            <h1>
                                {categoryName
                                    ? `${categoryName} Listing`
                                    : "Loading..."}
                            </h1>

                        </div>
                    </div>
                </div>
            </section>

            <div className="inner-shadow" />

            {/* Listing Section */}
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

                                <div className="professions-bx subCategory my-40">

                                    <div className="professions-title d-flex align-items-center justify-content-between mb-40">
                                        <h3>
                                            {categoryName} Categories
                                        </h3>
                                    </div>

                                    <div className="professions-list">
                                        <div className="row g-3 row-gap-2">

                                            {allsubcategory.length > 0 ? (

                                                allsubcategory.map((subcategory) => (

                                                    <div
                                                        className="col-6 col-sm-4 col-md-4 col-lg-3 col-xl-2"
                                                        key={subcategory.business_subcategory_id}
                                                    >

                                                        <Link
                                                            href={`/business-list/${subcategory.business_subcategory_url}`}
                                                        >

                                                            <div className="card card-bx businesses-card text-center">

                                                                <div className="img-card rounded-5">

                                                                    <img
                                                                        src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/subcategory/${subcategory.business_subcategory_image}`}
                                                                        alt={
                                                                            subcategory.business_subcategory_name
                                                                        }
                                                                        className="img-fluid"
                                                                        loading="lazy"
                                                                    />

                                                                </div>

                                                                <div className="businesses-caption">
                                                                    <h6>
                                                                        {
                                                                            subcategory.business_subcategory_name
                                                                        }
                                                                    </h6>
                                                                </div>

                                                            </div>

                                                        </Link>

                                                    </div>
                                                ))

                                            ) : (

                                                <div className="text-center py-5">
                                                    <h5>
                                                        No Subcategory Found
                                                    </h5>
                                                </div>

                                            )}

                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    )}

                </div>
            </section>

            <Footer />
        </>
    );
};

export default Page;