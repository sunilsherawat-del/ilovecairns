"use client";
import React, { useEffect, useState } from 'react';
import AOSInit from '../../AOSInit'
import Toplink from '../../Links';
import Navigation from '../../Navigation';
import Footer from '../../Footer';
import { useParams } from 'next/navigation';
import Slider from "react-slick";
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
    const [Blogtitle, setBlogTitle] = useState();
    const [publishedDate, setPublishedDate] = useState();
    const [blogBannerImage, setBlogBannerImage] = useState();
    const [blogDescription, setBlogBlogDescription] = useState();
    const [blogAuthor, setBlogBlogAuthor] = useState();
    const [otherBlogs, setOtherBlogs] = useState([]);
    const [allPopularBlogs, setPopularBlogs] = useState([]);

    const { blog_url } = useParams();
    
    useEffect(() => {
        const fatchBlogDetail = async () => {
            try {
                const response = await axios.get(`front/blog/${blog_url}`);

                setBlogTitle(response.data.data.blog_title);
                setPublishedDate(response.data.data.date_published);
                setBlogBannerImage(response.data.data.banner_image);
                setBlogBlogDescription(response.data.data.blog_description);
                setBlogBlogAuthor(response.data.data.blog_author);


            } catch (error) {
                console.log("error====>", error);
            }
        }
        fatchBlogDetail();
    }, []);

    useEffect(() => {
        const fatchOtherBlog = async () => {
            try {
                const response = await axios.get(
                    `front/orthe-blog/${blog_url}`
                );

                setOtherBlogs(response.data.otherBlogs);
            } catch (error) {
                console.log(error);
            }
        };

        if (blog_url) {
            fatchOtherBlog();
        }
    }, [blog_url]);

    useEffect(() => {
        const fatchBlogs = async () => {
            try {
                const response = await axios.get('front/popular-blog');
                setPopularBlogs(response.data.data);
            } catch (error) {
                console.log("Error====>", error);
            }
        }
        fatchBlogs();
    }, []);

    // Banner Data =============>
        
    const [bannerImage, setBannerImage] = useState("");
    useEffect(() => {
    const fetchBanner = async () => {
        try {
        const response = await axios.get("front/banner-detail/2");
        setBannerImage(response.data.data.banner_image);


        } catch (error) {
        console.log("Error====>", error);
        }
    };

    fetchBanner();
    }, []);
    // Banner Data =============>

    const formatDate = (dateString) => {
        const date = new Date(dateString);

        return date.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };
    const BlogSlider = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        mobileFirst: true,
        responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 3 }
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 480,
      settings: { slidesToShow: 1 }
    }
  ]
    };
    return (
        <>

            <div>
                {/*header*/}
                <Toplink />
                <AOSInit />
                {/*header*/}
                <Navigation />

                {/*inner banner section*/}
                <section className="inner-banner" style={{ background:`url(${process.env.NEXT_PUBLIC_API_URL}/image/banner/${bannerImage}) no-repeat top center / cover`}}>
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12 col-md-6 text-center">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb justify-content-center">
                                        <li className="breadcrumb-item"><a href="#">Home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">Blog</li>
                                    </ol>
                                </nav>
                                <h1>Feel the Beat of the Northern Territory</h1>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="hotel_info my-4">
                    <div className="container">
                        <div className="row row-gap-4">
                            <div className="col-12 col-lg-8">
                                <div className="nm_banner">
                                    <img src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/banner/${blogBannerImage}`} alt="{Blogtitle}" className="img-fluid" />
                                </div>
                                <div className="blog-decription mt-4">
                                    <h1>{Blogtitle}</h1>
                                    <div className="date-public">
                                        <span>Published on: <small>{formatDate(publishedDate)}</small></span>
                                        <span>By: <small>{blogAuthor}</small></span>
                                    </div>
                                    <div
                                        className="blog-content"
                                        dangerouslySetInnerHTML={{ __html: blogDescription }}
                                    />
                                </div>
                                <div className="cta-box experience_comfort mt-40">
                                    <img src="/image/blogCta.jpg" alt="blog post" className="img-fluid" />
                                    <div className="cta-caption">
                                        <h2>Experience the Top End in comfort.</h2>
                                        <p>From Mindil Beach sunsets to Kakadu adventures your stay starts here.</p>
                                        <div className='d-flex gap-1'>
                                            <a href="#" className="btn theme-white d-inline-flex text-uppercase btn-medium">Check Availability</a>
                                            <a href="#" className="btn theme-black-gradient d-inline-flex text-uppercase btn-medium">Reserve Now</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-lg-4">
                                <div className='positionFixed'>
                                    <div className="sidebar-event">
                                        <div className="title">
                                            <h3>See Other Blogs:</h3>
                                        </div>
                                        <div className="card-article blog_article">
                                            <ul className="list-unstyled">
                                                {otherBlogs.map((blogs, index) => (
                                                    <li className="align-items-center" key={index}>
                                                        <a href={`/blog/${blogs.blog_url}`}><span className="card-article-img"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/cover/${blogs.cover_image}`} alt={blogs.blog_title} className="img-fluid" /></span></a>
                                                        <div className="article-caption">
                                                            <a href="blog-detail.html">
                                                                <h5>{blogs.blog_title}</h5>
                                                                <p>{blogs.short_description}</p>
                                                                <span><img src="/image/calendar-outline.svg" /> {formatDate(blogs.date_published)}</span>
                                                            </a>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="cta_bx rounded-5 business_detail_cta_sidebar blog_cta_sidebar mt-4 pt-4 pt-lg-5 ps-4 pe-0 pb-0 text-end">
                                        <img src="/image/cta_BlogIcon.png" alt="blog post" className="img-fluid" style={{ width: '70%' }} />
                                        <div className="caption">
                                            <h4>Find the best hotels, restaurants, and guides near you.</h4>
                                            <a href="#">Explore Listings <i className="far fa-long-arrow-right" /></a>
                                        </div>
                                    </div>
                                    <div className="popular_blog mt-4">
                                        <div className="title">
                                            <h3>Popular reads:</h3>
                                        </div>
                                        <div className="row row-gap-3 mt-3">
                                            {allPopularBlogs.map((PopularBlog, index) => (
                                                <div className="col-6 col-sm-4 col-md-3 col-lg-6" key={index}>
                                                    <div className="popularPost">
                                                        <a href={`/blog/${PopularBlog.blog_url}`}>
                                                            <span className="popular_blogPost"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/cover/${PopularBlog.cover_image}`} alt={PopularBlog.blog_title} className="img-fluid" /></span>
                                                            <h5>{PopularBlog.blog_title}</h5>
                                                        </a>
                                                    </div>
                                                </div>
                                            ))}

                                            {/* <div className="col-6 col-sm-4 col-md-3 col-lg-6">
                                                <div className="popularPost">
                                                    <a href="blog-detail.html">
                                                        <span className="popular_blogPost"><img src="/image/blog-postImg1.jpg" alt="blog post" className="img-fluid" /></span>
                                                        <h5>Best Time of Year to Explore the Top End</h5>
                                                    </a>
                                                </div>
                                            </div>
                                            <div className="col-6 col-sm-4 col-md-3 col-lg-6">
                                                <div className="popularPost">
                                                    <a href="blog-detail.html">
                                                        <span className="popular_blogPost"><img src="/image/blog-postImg1.jpg" alt="blog post" className="img-fluid" /></span>
                                                        <h5>Must-Visit Cultural Spots in Darwin</h5>
                                                    </a>
                                                </div>
                                            </div>
                                            <div className="col-6 col-sm-4 col-md-3 col-lg-6">
                                                <div className="popularPost">
                                                    <a href="blog-detail.html">
                                                        <span className="popular_blogPost"><img src="/image/blog-postImg1.jpg" alt="blog post" className="img-fluid" /></span>
                                                        <h5>Best Time of Year to Explore the Top End</h5>
                                                    </a>
                                                </div>
                                            </div> */}
                                        </div>
                                    </div>
                                    <div className="cta_bx rounded-5 business_detail_cta_sidebar dard-blue-gradient mt-4">
                                        <img src="/image/travel-sales.png" alt="blog post" className="img-fluid" />
                                        <h4>Get exclusive discounts on Tours &amp; Activities in Darwin.</h4>
                                        <a href="#">Book Now <i className="far fa-long-arrow-right" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="category-profession my-80">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="title text-center mb-40">
                                    <span className="title-tag">Articles</span>
                                    <h2>Related Articles</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <Slider {...BlogSlider} className="article-slider">
                                    {otherBlogs.map((blogs, index) => (
                                        <div className="item" key={index}>
                                            <div className="slide-img">
                                                <a href={`/blog/${blogs.blog_url}`}><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/cover/${blogs.cover_image}`} alt={blogs.blog_title} className="img-fluid" /></a>
                                            </div>
                                            <div className="slide-description">
                                                <span className="date d-flex gap-2"><img src="/image/calendar-outline.svg" /> {formatDate(blogs.date_published)}</span>
                                                <a href={`/blog/${blogs.blog_url}`}>
                                                    <h5>{blogs.blog_title}</h5>
                                                    <p>{blogs.short_description}</p>
                                                </a>
                                            </div>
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
