"use client";
import React, { useEffect, useState } from 'react';
import AOSInit from '../../AOSInit'
import Navigation from '../../Navigation';
import Footer from '../../Footer';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Toplink from '../../Links';
import '../../../public/css/style.css';
import useAxiosInstances from '@/config/axios.config';
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
const Slider = dynamic(() => import("react-slick"), {
    ssr: false,
});
function page() {
    const { axios } = useAxiosInstances();
    const router = useRouter();
    const [businesName, setBusinesName] = useState();
    const [businesLocation, setBusinesLocation] = useState();
    const [businessBanner, setBusinessBanner] = useState();
    const [businesslogo, setBusinessLogo] = useState();
    const [businessRoomType, setBusinessRoomType] = useState();
    const [businessaddress, setBusinessAddress] = useState();
    const [businesscontact, setBusinessContact] = useState();
    const [businesswebsite, setBusinessWebsite] = useState();
    const [businesscity, setBusinessCity] = useState();
    const [businessOerview, setBusinessOverview] = useState();
    const [paymentStatus, setPaymentStatus] = useState();
    const [facebooklink, setFacebookLink] = useState();
    const [instagramlink, setInstagramLink] = useState();
    const [tiktoklink, setTiktokLink] = useState();
    const [youtubelink, setYoutubeLink] = useState();
    const [whatsapplink, setWhatsappLink] = useState();
    const [userId, setUsaerId] = useState();
    const [businessId, setBusinessId] = useState();
    const [businessMap, setBusinessMap] = useState();
    const [otherBusiness, setOtherBusiness] = useState([]);
    const [allTopBusiness, setAllTopBusiness] = useState([]);
    const [allamenities, setAmenities] = useState([]);
    const [allservice, setService] = useState([]);

    const { business_url } = useParams();


    useEffect(() => {
        if (!business_url) return;

        const fetchBusinessDetail = async () => {
            try {
                const response = await axios.get(
                    `front/business/${business_url}`
                );

                const data = response.data.data;

                setBusinesName(data.business_name);
                setBusinesLocation(data.business_address);
                setBusinessRoomType(data.business_feature);
                setBusinessOverview(data.business_overview);
                setBusinessMap(data.business_map);
                setBusinessBanner(data.business_banner_image);
                setBusinessLogo(data.business_logo);
                setFacebookLink(data.facebook_link);
                setInstagramLink(data.instagram_link);
                setTiktokLink(data.tiktok_link);
                setYoutubeLink(data.youtube_link);
                setWhatsappLink(data.whatsapp_link);
                setBusinessAddress(data.business_address);
                setBusinessContact(data.business_contact_number);
                setBusinessWebsite(data.web_site_url);
                setBusinessCity(data.city_name);
                setPaymentStatus(data.payment_status);
                setUsaerId(data.user_id);
                setBusinessId(data.business_id);




                if (data.business_id) {
                    const amenitiesRes = await axios.get(
                        `front/amenities/${data.business_id}`
                    );

                    setAmenities(amenitiesRes.data.data);
                }

                if (data.business_id) {
                    const serviceRes = await axios.get(
                        `front/service/${data.business_id}`
                    );

                    setService(serviceRes.data.data);
                }



            } catch (error) {
                console.log(error);
            }
        };

        fetchBusinessDetail();
    }, [business_url]);
    const room_types = businessRoomType?.split(',') || [];

    useEffect(() => {
        if (!business_url || !businesscity) return;

        const fatchOtherBusiness = async () => {
            try {
                const response = await axios.get(
                    `front/other-business/${business_url}?city=${businesscity}`
                );
                setOtherBusiness(response.data.otherBusiness);
            } catch (error) {
                console.log(error);
            }
        };

        fatchOtherBusiness();
    }, [business_url, businesscity]);



    useEffect(() => {
        const fatchtopbusiness = async () => {
            try {
                const response = await axios.get(`front/top-business?city=${businesscity}`);
                setAllTopBusiness(response.data.data);
            } catch (error) {
                console.log("Error====>", error);
            }
        }
        fatchtopbusiness();
    }, [businesscity]);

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

    const handleClaim = (businessId) => {
        sessionStorage.setItem("business_id", businessId);
        router.push("/contact");
    };
    // Share Button ====>
    const otherBusinessSlider = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,

    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 3,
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

    return (
        <>

            <div>
                {/*header*/}
                <Toplink />
                <AOSInit />
                {/*header*/}
                <Navigation />

                 <section className="inner-banner" style={{ background: 'url(/image/businessDetailBanner.jpg) no-repeat center center / cover' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb justify-content-center">
                                        <li className="breadcrumb-item"><a href="#">Home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">{businesName}</li>
                                    </ol>
                                </nav>
                                <h1>{businesName}</h1>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="hotel_info my-40">
                    <div className="container">
                        <div className="row">
                            
                        </div>
                        <div className="row row-gap-4">
                            <div className="col-12 col-lg-8">
                                {/*inner banner section*/}
                                <div className="imggalleryBox mb-4">
                                    <div className="row g-3 position-relative">
                                        {/* Left Large Image */}
                                        <div className="col-md-12">
                                            <div className="main-image rounded-custom position-relative">
                                                <img src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/banner/${businessBanner}`} className="img-fluid" alt={businesName} />
                                                {businesslogo?.trim() && (
                                                    <div className="siteLogo">
                                                        <img
                                                            src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/logo/${businesslogo}`}
                                                            alt="Business Logo"
                                                        />

                                                    </div>

                                                )}
                                                {userId == 0 && (
                                                    <button
                                                        className="claim-badge"
                                                        onClick={() => handleClaim(businessId)}
                                                    >
                                                        Claim
                                                    </button>
                                                )}
                                                {(paymentStatus) == "paid" && (
                                                    <span className="featured-badge">Featured </span>
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="">
                                    <div className="title">
                                        <h2>{businesName}</h2>
                                        <address><i className="fal fa-map-marker-alt" /> {businesLocation}</address>
                                    </div>
                                    {room_types && room_types.length > 0 && (
                                        <div className="room-type">
                                            <span>Feature:</span>
                                            <ul className="list-keyword mb-0">
                                                {room_types.map((room_type, index) => (
                                                    <li key={index}>{room_type}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Share Button */}
                                    <ul className="hotel_social_list d-flex list-unstyled gap-2">
                                        {facebooklink && facebooklink !== "undefined" && (
                                            <li><a href={facebooklink}><img src="/image/facebook.png" alt="call" /></a></li>
                                        )}
                                        {tiktoklink && tiktoklink !== "undefined" && (
                                            <li><a href={tiktoklink}><img src="/image/tiktop.png" alt="mail" /></a></li>
                                        )}
                                        {instagramlink && instagramlink !== "undefined" && (
                                            <li>
                                                <a href={instagramlink} target="_blank" rel="noopener noreferrer">
                                                    <img src="/image/instagram.png" alt="instagram" />
                                                </a>
                                            </li>
                                        )}
                                        {youtubelink && youtubelink !== "undefined" && (
                                            <li>
                                                <a href={youtubelink} target="_blank" rel="noopener noreferrer">
                                                    <img src="/image/youtube.png" alt="instagram" />
                                                </a>
                                            </li>
                                        )}
                                        {whatsapplink && whatsapplink !== "undefined" && (
                                            <li><a href={whatsapplink}><img src="/image/whatapp.png" alt="share" /></a></li>
                                        )}
                                        <li><a href="#" onClick={(e) => { e.preventDefault(); handleNativeShare(); }} className="share_btn"><img src="/image/share.png" alt="share" /></a></li>
                                    </ul>
                                </div>

                                <div className="hotel-detail">
                                    <ul className="nav nav-pills position-sticky top-0 list-example">
                                        <li className="nav-item">
                                            <a className="nav-link" href="#list-item-1">{businesName} Details</a>
                                        </li>
                                        <li className="nav-item">
                                            <a className="nav-link" href="#list-item-2">Map</a>
                                        </li>
                                        <li className="nav-item">
                                            {/* <a className="nav-link" href="#list-item-3">Review</a> */}
                                        </li>
                                    </ul>
                                    <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" className="scrollspy-example" tabIndex={0}>
                                        {businessOerview && businessOerview.trim() !== "" && (
                                            <div
                                                className="detail-bx mb-40"
                                                dangerouslySetInnerHTML={{ __html: businessOerview }}
                                            />
                                        )}
                                        {allamenities && allamenities.length > 0 && (
                                            <div className="detail-bx mb-40">
                                                <h3>Amenities</h3>
                                                <ul className="list-hotel-info">
                                                    {allamenities.map((amenities, index) => (
                                                        <li key={index}>
                                                            <img
                                                                src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/amenities/${amenities.amenities_image}`}
                                                                alt={amenities.amenities_name}
                                                            />
                                                            {amenities.amenities_name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                        {typeof businessMap === "string" && businessMap.trim() !== "" && (
                                            <div className="detail-bx">
                                                <h3 id="list-item-2">Location</h3>
                                                <div className="map">
                                                    <iframe
                                                        src={businessMap}
                                                        width="100%"
                                                        height={400}
                                                        style={{ border: 0 }}
                                                        allowFullScreen
                                                        loading="lazy"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-lg-4">
                                <div>
                                    {allservice && allservice.length > 0 && (
                                        <div className="card bg-request request-callback rounded-5 mb-3">
                                            <div className="title mb-3 pb-lg-2">
                                                <h3>Service List</h3>
                                            </div>
                                            <ul className="listService list-unstyled checkList">
                                                {allservice.map((service) => (
                                                    <li key={service.business_service_id}><a href="#">{service.business_service}</a></li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>

                                <div className="sidebar-event event_hotel my-4 py-lg-3">
                                    <div className="title">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <h3>Top 5 Hotels in {businesscity}</h3>
                                            <a href="#" className="text-link">View More</a>
                                        </div>
                                    </div>
                                    <div className="card-article">
                                        <ul className="list-unstyled">
                                            {allTopBusiness.map((TopBusiness, index) => (
                                                <li className="align-items-center" key={index}>
                                                    <Link href={`/business/${TopBusiness.business_url}`}><span className="news-thumb"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${TopBusiness.business_image}`} alt={TopBusiness.business_name} className="img-fluid" /></span></Link>
                                                    <div className="article-caption">
                                                        {(TopBusiness.payment_status) == "paid" && (
                                                            <span className="featured-badge">Featured</span>
                                                        )}
                                                        <Link href={`/business/${TopBusiness.business_url}`}>
                                                            <h5>{TopBusiness.business_name}</h5>
                                                            <span><img src="/image/fluent_location.svg" />{TopBusiness.business_address}</span>
                                                        </Link>
                                                    </div>
                                                </li>
                                            ))}

                                        </ul>
                                    </div>
                                </div>
                                <div className="card bg-request request-callback rounded-5">
                                    <div className="title mb-3 pb-lg-2">
                                        <h3>Location / Contacts</h3>
                                    </div>
                                    <ul className="listAddress list-unstyled mb-0">
                                        <li><span><i className="fas fa-map-marker-alt" /> Address:</span> {businessaddress}</li>
                                        <li><span><i className="fas fa-phone" /> Phone:</span> <a href={`tel:${businesscontact}`}>{businesscontact}</a></li>
                                        <li><span><i className="fas fa-browser" /> Website:</span> <a href={`${businesswebsite}`} target="_blank">{businesswebsite}</a></li>
                                    </ul>
                                </div>
                                <div className="cta_bx rounded-5 business_detail_cta_sidebar mt-4 pt-5 pb-0">
                                    <h4>Hungry in Darwin? Your table is waiting.</h4>
                                    <a href="#">Explore Listings <i className="far fa-long-arrow-right" /></a>
                                    <img src="/image/business_detail_sidebar.png" alt="user icon" className='mt-4 mb-0' />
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
                                    <span className="title-tag">Explore</span>
                                    <h2>Similar Hotels in {businesscity}</h2>
                                </div>
                                <div className="row row-gap-4">
                                    <div className="col-12 col-md-8 col-lg-9">
                                        <Slider {...otherBusinessSlider}>
                                            {otherBusiness.map((other, index) => (
                                                <div key={other.business_id || index}>
                                                    <div className="card card-bx rounded-4 p-2 article-bx">
                                                        <div className="card-img">
                                                            <img
                                                                src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${other.business_image}`}
                                                                className="img-fluid"
                                                                alt={other.business_name}
                                                            />
                                                            {other.payment_status === "paid" && (
                                                                <span className="featured-badge">Featured</span>
                                                            )}
                                                        </div>

                                                        <h6 className="d-flex align-items-center justify-content-between">
                                                            {other.business_name}
                                                            <a
                                                                href="#"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    handleNativeShare();
                                                                }}
                                                            >
                                                                <i className="fas fa-share-alt"></i>
                                                            </a>
                                                        </h6>

                                                        <p>
                                                            <img src="/image/fluent_location.svg" />
                                                            {other.business_address}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </Slider>
                                    </div>
                                    <div className="col-12 col-md-4 col-lg-3">
                                        <div className="card-cta">
                                            <img src="/image/ctaBusinessIcon1.jpg" alt="cta" />
                                            <div className="caption">
                                                <h3><small>Planning a trip to the</small> <em>Northern Territory?</em></h3>
                                                <a href="#" className="d-flex align-items-center gap-2 justify-content-center">Check Guide <i className="far fa-arrow-right" /></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
