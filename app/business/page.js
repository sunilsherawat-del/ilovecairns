"use client";
import React, { useEffect, useMemo, useState } from 'react'
import Navigation from "../Navigation";
import Footer from "../Footer";
import Toplink from "../Links";
import Aosinit from "../AOSInit"
import Link from 'next/link';
import useAxiosInstances from '@/config/axios.config';
import dynamic from "next/dynamic";
const Slider = dynamic(() => import("react-slick"), {
    ssr: false,
}); 
function page() {

    // Page Data =============>
    const { axios } = useAxiosInstances();
    const [pagetitle, setPageTitle] = useState("");
    const [pageName, setPageName] = useState("");
    const [sortType, setSortType] = useState("date");
    const [bannerImage, setBannerImage] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const [businessCategoryAll, setBusinessCategory] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [appliedCategory, setAppliedCategory] = useState("All");
    const [businessCard, setBusinessCard] = useState([]);
    const [subCategoryAll, setSubCategoryAll] = useState([]);
    const [selectedSubItems, setSelectedSubItems] = useState([]);
    const [appliedSubFilter, setAppliedSubFilter] = useState([]);
    useEffect(() => {
        const loadAll = async () => {
            try {
                const [
                    pageRes,
                    bannerRes,
                    categoryRes,
                    businessRes,
                    subCategoryRes
                ] = await Promise.all([
                    axios.get("front/page-detail/4"),
                    axios.get("front/banner-detail/4"),
                    axios.get("front/business-category"),
                    axios.get("front/all-business"),
                    axios.get("front/business-subcategory"),
                ]);

                // Page
                setPageTitle(pageRes.data.data.page_title);
                setPageName(pageRes.data.data.page_name);

                // Banner
                setBannerImage(bannerRes.data.data.banner_image);

                // Categories
                setBusinessCategory(categoryRes.data.data);

                // Business
                setBusinessCard(businessRes.data.data);
                setSubCategoryAll(subCategoryRes.data.data);

            } catch (err) {
                console.log("LOAD ERROR:", err);
            }
        };

        loadAll();
    }, []);

    // ================= CATEGORY WISE CHECKBOX LIST =================

    const filteredSubCategories = useMemo(() => {
        return selectedCategory === "All"
            ? subCategoryAll
            : subCategoryAll.filter(
                (item) =>
                    String(item.business_category_id) === String(selectedCategory)
            );
    }, [selectedCategory, subCategoryAll]);


    // ================= CHECKBOX HANDLE =================

    const handleSubCheckboxChange = (id) => {
        setSelectedSubItems((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };


    // ================= APPLY FILTER =================

    const handleApply = () => {
        setAppliedCategory(selectedCategory);
        setAppliedSubFilter(selectedSubItems);
        setCurrentPage(1);
    };



    // ================= CANCEL FILTER =================

    const handleCancel = () => {
        setSelectedCategory("All");
        setAppliedCategory("All");

        setSelectedSubItems([]);
        setAppliedSubFilter([]);

        setCurrentPage(1);
    };

    // ================= FINAL FILTERED DATA =================

    const checkboxFiltered = useMemo(() => {
    let filtered = businessCard;

    // CATEGORY FILTER
    if (appliedCategory !== "All") {
        filtered = filtered.filter(
            (item) =>
                String(item.business_category_id) === String(appliedCategory)
        );
    }

    // SUBCATEGORY FILTER (IMPORTANT FIX)
    if (appliedSubFilter.length > 0) {
        const selected = appliedSubFilter.map(String);

        filtered = filtered.filter((item) =>
            selected.includes(String(item.business_subcategory_id))
        );
    }


    return filtered;
}, [appliedCategory, appliedSubFilter, businessCard]);
    // ================= SORTING =================

    const sortedData = useMemo(() => {

        let data = [...checkboxFiltered];

        // featured first
        data.sort((a, b) => Number(b.feature) - Number(a.feature));

        // old to new
        if (sortType === "date") {

            data.sort(
                (a, b) =>
                    new Date(a.created_at) -
                    new Date(b.created_at)
            );

        }

        // new to old
        if (sortType === "time") {

            data.sort(
                (a, b) =>
                    new Date(b.created_at) -
                    new Date(a.created_at)
            );

        }

        return data;

    }, [checkboxFiltered, sortType]);


    // ================= PAGINATION =================

    const paginatedBusinesses = useMemo(() => {

        const start = (currentPage - 1) * itemsPerPage;

        return sortedData.slice(
            start,
            start + itemsPerPage
        );

    }, [sortedData, currentPage, itemsPerPage]);


    // ================= CTA =================

    const finalList = useMemo(() => {

        const list = [...paginatedBusinesses];

        if (list.length > 4) {

            list.splice(4, 0, {
                type: "cta",
                title: "Shop the best deals in Town",
                image: "/image/cinema-basket.png",
            });

        }

        return list;

    }, [paginatedBusinesses]);


    // ================= TOTAL =================

    const totalBusiness = checkboxFiltered.length;

    const totalPages = useMemo(() => {

        return Math.ceil(
            checkboxFiltered.length / itemsPerPage
        );

    }, [checkboxFiltered, itemsPerPage]);
    // Tab Filter card =====================>

    //  Business tab End=============>

    const listing = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                }
            }
        ]
    };
    



    // Share Button ====>
    const handleNativeShare = async () => {
        const shareData = {
            title: document.title,
            text: "Check this out!",
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.log("Share cancelled", err);
            }
        } else {
            alert("Sharing not supported in this browser");
        }
    };
    // Share Button ====>


    return (
        <>
            <div>
                <Toplink />
                <Aosinit />
                {/*header*/}
                <Navigation />
                <section className="inner-banner businessBanner" style={{ background: `url(${process.env.NEXT_PUBLIC_API_URL}/image/banner/${bannerImage}) no-repeat top center / cover` }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb justify-content-center">
                                        <li className="breadcrumb-item"><a href="#">{pageName}</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">Listing</li>
                                    </ol>
                                </nav>
                                <h1>{pagetitle}</h1>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="inner-shadow" />
                <section className="profession-listing pt-40 pb-80 grayBg">
                    <div className="container">
                        <div className="row">
                            <div className="col-12 col-lg-4 col-xl-3">
                                <div className="filter-bar navbar-expand-lg">
                                    <div className="filter-title d-lg-none d-flex align-items-center justify-content-between" data-bs-toggle="offcanvas" href="#filter-sidebar" role="button" aria-controls="filter-sidebar">Filter <i className="fas fa-filter" /></div>
                                    <div className="offcanvas offcanvas-lg offcanvas-start" tabIndex={-1} id="filter-sidebar" aria-labelledby="offcanvasExampleLabel">
                                        <div className="filter-bx">
                                            <div className="offcanvas-header">
                                                <h5 className="offcanvas-title" id="offcanvasExampleLabel">Filter by</h5>
                                                <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
                                            </div>
                                            <div className="offcanvas-body flex-column">
                                                <div className="title d-none d-lg-block">Filter by</div>
                                                <form className="form-filter" onSubmit={(e) => e.preventDefault()}>
                                                    <div className="group-bx">
                                                        <i className="far fa-times filter-keyword" />
                                                        <h6>Tags/Keywords</h6>
                                                        <ul className="list-keyword">

                                                            {/* ALL BUTTON */}
                                                            <li
                                                                className={`btn ${selectedCategory === "All"
                                                                    ? "active"
                                                                    : ""
                                                                    }`}
                                                                onClick={() => setSelectedCategory("All")}
                                                            >
                                                                All
                                                            </li>

                                                            {businessCategoryAll.map((businessCategory, index) => (

                                                                <div key={index}>

                                                                    <li
                                                                        className={`btn ${String(selectedCategory) ===
                                                                            String(
                                                                                businessCategory.business_category_id
                                                                            )
                                                                            ? "active"
                                                                            : ""
                                                                            }`}
                                                                        onClick={() =>
                                                                            setSelectedCategory(
                                                                                String(
                                                                                    businessCategory.business_category_id
                                                                                )
                                                                            )
                                                                        }
                                                                    >
                                                                        {businessCategory.business_category_name}
                                                                    </li>

                                                                </div>

                                                            ))}

                                                        </ul>
                                                    </div>
                                                    <div className="group-bx">
                                                        <h6>Filter Targets</h6>
                                                        <div className="select-category">

                                                            {filteredSubCategories.map((sub) => (
                                                                <div className="check-bx" key={sub.business_subcategory_id}>
                                                                    <div className="form-check">
                                                                        <input
                                                                            className="form-check-input"
                                                                            type="checkbox"
                                                                            checked={selectedSubItems.includes(sub.business_subcategory_id)}
                                                                            onChange={() =>
                                                                                handleSubCheckboxChange(sub.business_subcategory_id)
                                                                            }
                                                                        />

                                                                        <label className="form-check-label">
                                                                            {sub.business_subcategory_name}
                                                                        </label>
                                                                    </div>
                                                                </div>
                                                            ))}

                                                        </div>
                                                    </div>
                                                    <div className="btn_group d-flex justify-content-between">

                                                        <button
                                                            type="button"
                                                            onClick={handleApply}
                                                            className="btn btn-theme btn-black btn-sm"
                                                        >
                                                            Apply
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={handleCancel}
                                                            className="btn btn-theme btn-outline btn-sm"
                                                        >
                                                            Cancel
                                                        </button>

                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-lg-8 col-xl-9">
                                <div className="serach-filter">
                                    {/* <form className="serach-bx d-flex align-items-center">
                                        <div className="form-group">
                                            <i className="fal fa-search" />
                                            <input type="serach" placeholder="Search" name />
                                        </div>
                                        <button type="submit" className="btn btn-theme rounded-5">Search</button>
                                    </form> */}
                                </div>
                                <div className="professions-bx">
                                    <div className="professions-title d-flex align-items-center justify-content-between mb-40">
                                        <h3>{totalBusiness} Businesses</h3>
                                        <div className="short-filter">
                                            <span className="icon"><img src="/image/bx_sort.svg" /></span>
                                            <span>
                                                Sort by:
                                                <select onChange={(e) => setSortType(e.target.value)}>
                                                    <option value="date">Date</option>
                                                    <option value="time">Time</option>
                                                </select>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="professions-list">
                                        <div className="row g-3 row-gap-2">
                                            {finalList.map((item, index) => {
                                                if (item.type === "cta") {
                                                    return (
                                                        <div key={`cta-${index}`} className="col-6 col-sm-6 col-md-4 col-xl-3">
                                                            <div className="card card-bx businesses-cta-bg1">
                                                                <div className="businesses-cta">
                                                                    <a className="btn btn-circle">
                                                                        <i className="far fa-arrow-right" />
                                                                    </a>
                                                                    <img src={item.image} alt="" className="img-fluid" />
                                                                    <h6>{item.title}</h6>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                }

                                                return (
                                                    <div key={item._id || index} className="col-6 col-sm-6 col-md-4 col-xl-3">
                                                        <Link href={`/business/${item.business_url}`}>
                                                            <div className="card card-bx border-0 businesses-card">
                                                                <div className="img-card">
                                                                    <img src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${item.business_image}`} alt={item.business_name} />
                                                                </div>

                                                                <div className="businesses-caption">
                                                                    {Number(!item.user_id) === 0 && (
                                                                        <span className="featured-badge">Featured</span>
                                                                    )}
                                                                    <h6 className="d-flex align-items-center justify-content-between">{item.business_name}
                                                                    </h6>
                                                                    <p>
                                                                        <img src="/image/fluent_location.svg" alt="" />
                                                                        {item.distance || "2.5 km from center"}
                                                                    </p>
                                                                    <div className="d-flex align-items-center justify-content-between w-100 px-2">
                                                                        <span className="btn btn-outline rounded-2 flex-none">View More</span>
                                                                        <span className='btn btn-theme btn-sm-2' onClick={(e) => { e.preventDefault(); handleNativeShare(); }}>
                                                                            <i className="fas fa-share-alt"></i>
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        <div className="professions-bottom d-flex align-items-center justify-content-center justify-content-md-between mt-40 gap-3 flex-wrap">

                                            <ul className="pagination">

                                                <li className="page-item" onClick={() => setCurrentPage(1)}>
                                                    <a className="page-link">«</a>
                                                </li>

                                                <li className="page-item" onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>
                                                    <a className="page-link">‹</a>
                                                </li>

                                                {[...Array(totalPages)].map((_, i) => (
                                                    <li
                                                        key={i}
                                                        className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                                                        onClick={() => setCurrentPage(i + 1)}
                                                    >
                                                        <a className="page-link">{i + 1}</a>
                                                    </li>
                                                ))}

                                                <li className="page-item" onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}>
                                                    <a className="page-link">›</a>
                                                </li>

                                                <li className="page-item" onClick={() => setCurrentPage(totalPages)}>
                                                    <a className="page-link">»</a>
                                                </li>

                                            </ul>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className='mt-80'>
                    <div className='container'>
                        <div className='row'>
                            <div className='col-12'>
                                <div className="title text-center mb-40">
                                    <h2 data-aos="fade-down" className="aos-init aos-animate">Related Business Category</h2>
                                </div>
                                <Slider {...listing} className="listing-category-slider category mt-40">
                                    {businessCategoryAll.map((businessCategory, index) => (
                                        
                                        <div className="items" key={index}>
                                            <Link href={`/category/${businessCategory.business_category_url}`}>
                                            <span className="img-cricle"><img src={businessCategory.business_category_image ? `${process.env.NEXT_PUBLIC_API_URL}/image/business/category/${businessCategory.business_category_image}` : '/placeholder.png'} alt={businessCategory.business_category_name} /></span>
                                            <p>{businessCategory.business_category_name}</p>
                                            </Link>
                                        </div>
                                      
                                    ))}
                                </Slider>
                            </div>
                        </div>
                    </div>
                </section>
                <Footer />
            </div>


        </>
    )
}

export default page
