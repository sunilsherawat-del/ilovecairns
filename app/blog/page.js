"use client";
import React, { useEffect, useState } from 'react'
import Navigation from '../Navigation'
import Footer from '../Footer'
import Aosinit from "../AOSInit"
import Toplink from '../Links';
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();

    const [allBlogs, setBlogs] = useState([]);
    useEffect(() => {
        const fatchBlogs = async () => {
            try {
                const response = await axios.get('front/blog');
                setBlogs(response.data.data);
            } catch (error) {
                console.log("Error====>", error);
            }
        }
        fatchBlogs();
    }, []);
    const formatDate = (dateString) => {
        const date = new Date(dateString);

        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
        });
    };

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
    
    return (
        <>
            <div>
                <Toplink />
                <Aosinit />
                {/*header*/}
                <Navigation />
                {/*inner banner section*/}

                <section className="inner-banner" style={{ background:`url(${process.env.NEXT_PUBLIC_API_URL}/image/banner/${bannerImage}) no-repeat top center / cover`}}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb justify-content-center">
                                        <li className="breadcrumb-item"><a href="#">Home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">Blog</li>
                                    </ol>
                                </nav>
                                <h1>Blog</h1>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="inner-shadow" />
                <section className="blog my-80">
                    <div className="container">
                        <div className="row row-gap-4">
                            {allBlogs.map((blog, index) => (
                            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
                                <div className="blog-list align-items-center">
                                    <a href={`/blog/${blog.blog_url}`}>
                                        <span className="card-article-img"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/blog/cover/${blog.cover_image}`} alt={blog.blog_title} className="img-fluid" /></span>
                                        <div className="article-caption">
                                            <span><img src="/image/calendar-outline.svg" />{formatDate(blog.date_published)}</span>
                                            <h5>{blog.blog_title}</h5>
                                            <p>{blog.short_description}</p>
                                        </div>
                                    </a>
                                </div>
                            </div>
                            ))}
                        </div>
                    </div>
                </section>
                <Footer />
            </div>

        </>
    )
}

export default page
