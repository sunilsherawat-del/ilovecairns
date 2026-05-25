"use client";
import { useEffect, useState } from "react";
import Slider from "react-slick";
import Navigation from "./Navigation";
import Footer from "./Footer";
import LinkS from "./Links";
import Aosinit from "./AOSInit"
import Link from "next/link";
import { useRouter } from "next/navigation";
import useAxiosInstances from "@/config/axios.config";
export default function Home() {
  const router = useRouter();
  // Page Data =============>
  const { axios } = useAxiosInstances();
  const [pagetitle, setPageTitle] = useState("");
  const [pagedescription, setPageDescription] = useState("");
  const [bannerImage, setBannerImage] = useState("");
  const [businessProfessionCategoryAll, setBusinessProfessionCategory] = useState([]);
  const [businessCategoryAll, setBusinessCategory] = useState([]);
  const [businessCategoryStatusAll, setBusinessStatusCategory] = useState([]);
  const [activeTab, setActiveTab] = useState("All");
  const [businessCard, setBusinessCard] = useState([]);
  const [allBlogs, setBlogs] = useState([]);
  const [activeExploreTab, setActiveExploreTab] = useState("All");
  const [restaurantsCard, setRestaurantsCard] = useState([]);
  const [businessPageTitle, setBusinessPageTitle] = useState("");
  const [homeBusiness, setHomeBusiness] = useState([]);
  const [discountPagetitle, setDiscountPageTitle] = useState("");
  const [discountPagetitleOne, setDiscountPageTitleOne] = useState("");
  const [discountPageDescriptionOne, setDiscountPageDescriptionOne] = useState("");
  const [discountbannerImageOne, setDiscountBannerImageOne] = useState("");
  const [discountPagetitleTwo, setDiscountPageTitleTwo] = useState("");
  const [discountPageDescriptionTwo, setDiscountPageDescriptionTwo] = useState("");
  const [discountbannerImageTwo, setDiscountBannerImageTwo] = useState("");
  const [allEvents, setAllEvents] = useState([]);



  const filteredCards =
    activeTab === "All"
      ? businessCard
      : businessCard.filter(card =>
        card.business_category_id === activeTab
      );
  //  Business tab End=============>

  //  profession tab Start=============>

  // console.log(professionCard);
  const filteredprofession =
    activeExploreTab === "All"
      ? businessCard
      : businessCard.filter(card =>
        String(card.business_category_id) === activeExploreTab
      );
  //  profession tab End=============>

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 9,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        }
      }
    ]
  };
  const upcomingsettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,

  }


  const topSixs = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        }
      }
    ]
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

 



  // Search Business ==================>
  const [city, setCity] = useState("");
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [category, setCategory] = useState("");
  const [categorySuggestions, setCategorySuggestions] = useState([]);
  const [business, setBusiness] = useState("");
  const [businessSuggestions, setBusinessSuggestions] = useState([]);

  const fetchCities = async (value) => {
    if (!value) return setCitySuggestions([]);

    try {
      const res = await axios.get(
        `front/search-business-city?city=${value}`
      );
      setCitySuggestions(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };



  const fetchCategory = async (value) => {
    if (!value) return setCategorySuggestions([]);

    try {
      const res = await axios.get(
        `front/search-business-category?category=${value}`
      );

      setCategorySuggestions(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchBusiness = async (value) => {
    if (!value) return setBusinessSuggestions([]);

    try {
      const res = await axios.get(
        `front/search-business?business=${value}`
      );

      setBusinessSuggestions(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const handleSearch = (e) => {
    e.preventDefault();

    if (selectedBusiness?.business_url) {
      router.push(`/business/${selectedBusiness.business_url}`);
      return;
    }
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
  useEffect(() => {
    const loadAll = async () => {
      try {
        const [
          pageRes,
          bannerRes,
          businessRes,
          categoryRes,
          statusCategoryRes,
          professionCategoryRes,
          blogRes,
          restaurantRes,
          homeBusinessRes,
          eventRes,
          page6Res,
          page8Res,
          page9Res,
          banner9Res,
          page10Res,
          banner10Res
        ] = await Promise.all([
          axios.get("front/page-detail/1"),
          axios.get("front/banner-detail/1"),
          axios.get("front/business"),
          axios.get("front/business-category"),
          axios.get("front/home-status-business-category"),
          axios.get("front/business-profession-category"),
          axios.get("front/blog"),
          axios.get("front/business-restaurants"),
          axios.get("front/home-page-business"),
          axios.get("front/event"),
          axios.get("front/page-detail/6"),
          axios.get("front/page-detail/8"),
          axios.get("front/page-detail/9"),
          axios.get("front/banner-detail/9"),
          axios.get("front/page-detail/10"),
          axios.get("front/banner-detail/10"),
        ]);

        // Page
        setPageTitle(pageRes.data.data.page_title);
        setPageDescription(pageRes.data.data.page_description);

        // Banner
        setBannerImage(bannerRes.data.data.banner_image);

        // Business
        setBusinessCard(businessRes.data.data);

        // Categories
        setBusinessCategory(categoryRes.data.data);

        // Status Categories
        setBusinessStatusCategory(statusCategoryRes.data.data);

        // Profession Categories
        setBusinessProfessionCategory(professionCategoryRes.data.data);

        // Blogs
        setBlogs(blogRes.data.data);

        // Restaurants
        setRestaurantsCard(restaurantRes.data.data || []);

        // Home Business
        setHomeBusiness(homeBusinessRes.data.data);

        // Events
        setAllEvents(eventRes.data.data);

        // Page 6
        setBusinessPageTitle(page6Res.data.data.page_title);
        // Page 8
        setDiscountPageTitle(page8Res.data.data.page_title);

        // Page 9
        setDiscountPageTitleOne(page9Res.data.data.page_title);
        setDiscountPageDescriptionOne(page9Res.data.data.page_description);

        // banner 9
        setDiscountBannerImageOne(banner9Res.data.data.banner_image);

        // Page 10
        setDiscountPageTitleTwo(page10Res.data.data.page_title);
        setDiscountPageDescriptionTwo(page10Res.data.data.page_description);
        // banner 10
        setDiscountBannerImageTwo(banner10Res.data.data.banner_image);


      } catch (err) {
        console.log("LOAD ERROR:", err);
      }
    };

    loadAll();
  }, []);
  
  return (
    <>
      <div>
        <LinkS />
        <Aosinit />
        {/*header*/}
        <Navigation />
        {/*banner section*/}
        <section
          className="home-banner pb-100"
          style={{ background:`url(${process.env.NEXT_PUBLIC_API_URL}/image/banner/${bannerImage}) no-repeat top center / cover` }}
        >
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-12 col-lg-6">
                <div className="title" data-aos="fade-down">
                  <h1>{pagetitle}</h1>
                  <p>{pagedescription}</p>
                </div>
              </div>
              <div className="col-12 col-lg-5">
                <div className="search-filter" data-aos="fade-up">
                  <h3>Search Category by Business</h3>
                  <form className="form-serach" onSubmit={handleSearch}>
                    <div className="form-floating" style={{ position: "relative" }}>
                      <input
                        type="text"
                        className="form-control"
                        id="floatingCity"
                        placeholder="City"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          fetchCities(e.target.value);
                        }}
                      />

                      <label htmlFor="floatingCity">
                        <span className="icon">
                          <img src="/image/hugeicons-location.svg" />
                        </span>
                        City
                      </label>

                      {/* Suggestions */}
                      {citySuggestions.length > 0 && (
                        <ul className="suggestion-box">
                          {citySuggestions.map((item, i) => (
                            <li
                              key={i}
                              onClick={() => {
                                setCity(item);
                                setCitySuggestions([]);
                              }}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="form-floating" style={{ position: "relative" }}>
                      <input
                        type="text"
                        className="form-control"
                        id="floatingCity"
                        placeholder="City"
                        value={category}
                        onChange={(e) => {
                          setCategory(e.target.value);
                          fetchCategory(e.target.value);
                        }}
                      />

                      <label htmlFor="floatingCity">
                        <span className="icon">
                          <img src="/image/category-search.svg" />
                        </span>
                        Category
                      </label>

                      {/* Suggestions */}
                      {categorySuggestions.length > 0 && (
                        <ul className="suggestion-box">
                          {categorySuggestions.map((item, i) => (
                            <li
                              key={i}
                              onClick={() => {
                                setCategory(item);
                                setCategorySuggestions([]);
                              }}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="form-floating" style={{ position: "relative" }}>
                      <input
                        type="search"
                        className="form-control"
                        id="floatingCity"
                        placeholder="What are you looking for ?"
                        value={business}
                        onChange={(e) => {
                          setBusiness(e.target.value);
                          fetchBusiness(e.target.value);
                        }}
                      />

                      <label htmlFor="floatingCity">
                        <span className="icon">
                          <img src="/image/search.svg" /></span> Search</label>

                      {/* Suggestions */}
                      {businessSuggestions.length > 0 && (
                        <ul className="suggestion-box">
                          {businessSuggestions.map((item, i) => (
                            <li
                              key={i}
                              onClick={() => {
                                setBusiness(item.business_name);
                                setBusinessSuggestions([]);
                                setSelectedBusiness(item);
                              }}
                            >
                              {item.business_name}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <button type="submit" className="btn btn-theme rounded-3">Submit</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="category-profession mt-100">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="title text-center mb-40" data-aos="fade-down">
                  <h2>Category by Business</h2>
                </div>
                <Slider {...settings} className="category-slider category" data-aos="fade-up">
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

        <section className="category-profession py-80 my-80 grayBg">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="title text-center mb-40">
                  <span className="title-tag" data-aos="fade-up">Explore</span>
                  <h2 data-aos="fade-down">Explore in Northern Territory</h2>
                </div>
                <div className="filter-tab" data-aos="fade-up">
                  <div className="filter-button mt-40 mb-80">
                    {[
                      { business_category_id: "All", business_category_name: "All" },
                      ...businessCategoryStatusAll
                    ].map((cat) => (
                      <button
                        key={cat.business_category_id}
                        className={`btn ${activeTab === cat.business_category_id ? "active" : ""}`}
                        onClick={() => setActiveTab(cat.business_category_id)}
                      >
                        {cat.business_category_name}
                      </button>
                    ))}
                  </div>

                  <div id="tab-contant" className="row row-gap-4" data-aos="fade-down">
                    {filteredCards.map((card) => (
                      <div key={card.business_id} className="col-12 col-sm-6 col-md-6 col-lg-3 box">
                        <div className="card card-bx rounded-3">
                          <Link href={`/business/${card.business_url}`}>
                            <div className="card-img">
                              <img
                                src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${card.business_image}`}
                                className="img-fluid"
                                alt={card.business_name}
                              />
                              {(card.payment_status) == "paid" && (
                                <span className="featured-badge">Featured</span>
                              )}
                            </div>
                          </Link>
                          <h6 className="d-flex align-items-center justify-content-between">
                            {card.business_name}
                          </h6>
                          <div className="px-3 pb-3 h-100">
                            <Link href={`/business/${card.business_url}`} className="d-flex flex-wrap h-100 align-items-center align-content-between">
                              <p><img src="/image/fluent_location.svg" /> {card.business_address}</p>
                              <div className="d-flex align-items-center justify-content-between w-100">
                                <span className="btn btn-outline rounded-2 flex-none">View More</span>
                                <span className="btn btn-theme btn-sm-2" onClick={(e) => { e.preventDefault(); handleNativeShare(); }}>
                                  <i className="fas fa-share-alt"></i>
                                </span>
                              </div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-40"><a href="/business" className="d-flex align-items-center gap-2 justify-content-center btn btn-theme m-auto">View All <i className="far fa-arrow-right"></i></a></div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12 box">
                <div className="card-cta py-80 px-3 h-auto mt-40" style={{background:'rgb(0 0 0 / 50%) url("/image/cairns_city.jpg") no-repeat top center / cover', backgroundBlendMode: 'multiply'}}>
                  <div className="caption position-static text-center"> 
                    <h3><small>Planning a trip to the</small> <br /> <em>Northern Territory?</em></h3>
                    <a href="#" className="d-flex align-items-center gap-2 justify-content-center btn btn-theme m-auto">Check Guide <i className="far fa-arrow-right" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="top-event">
          <div className="container">
            <div className="row row-gap-4">
              <div className="col-12">
                <div className="">
                  <div className="title">
                    <div className="d-flex align-items-center justify-content-between" data-aos="fade-down">
                      <h3>Top 5 Restaurants</h3>
                      <a href="#" className="text-link">View More</a>
                    </div>
                  </div>
                  <div className="card-article row">
                    {restaurantsCard.map((restaurants, index) => (
                    <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
                      <div className="card card-bx rounded-3">
                        <div className="card-img">
                          <a href={`/business/${restaurants.business_url}`}><span className="card-article-img"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${restaurants.business_image}`} alt={restaurants.business_name} className="img-fluid" /></span></a>
                            {(restaurants.payment_status) == "paid" && (
                              <span className="featured-badge">Featured</span>
                            )}
                        </div>
                        <h6 className="d-flex align-items-center justify-content-between">
                          {restaurants.business_name}
                        </h6>
                        <div className="px-3 pb-3">
                          <Link href={`/business/${restaurants.business_url}`} className="d-flex flex-wrap h-100 align-items-center align-content-between row-gap-2">
                            <p><img src="/image/fluent_location.svg" /> {restaurants.business_address}</p>
                            <span><i className="fas fa-star" /> <b>4.4</b> (240 Ratings)</span>
                            <div className="d-flex align-items-center justify-content-between w-100">
                              <span className="btn btn-outline rounded-2 flex-none">View More</span>
                              <span className="btn btn-theme btn-sm-2" onClick={(e) => { e.preventDefault(); handleNativeShare(); }}>
                                <i className="fas fa-share-alt"></i>
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="gray-bg rounded-3 p-3 p-sm-4 mt-40">
                  <div className="upcomming-event">
                    <div className="title">
                      <div className="d-flex align-items-center justify-content-between mb-4" data-aos="fade-down">
                        <h3>Upcoming Events in Cairns</h3>
                        <a href="#" className="text-link">View More</a>
                      </div>
                    </div>
                    <Slider {...upcomingsettings} className="event-slider" data-aos="fade-down">
                      {allEvents.map((event) => (
                        <div className="event-item" key={event.event_id}>
                          <div className="slide-img"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/event/${event.event_image}`} alt={event.event_title} /></div>
                          <div className="slide-caption">
                            <h3>{event.event_title}</h3>
                            <ul className="list-unstyled d-flex align-items-center gap-4">
                              <li><img src="/image/calendra.svg" alt="Restaurant" /> {formatDate(event.event_date)}</li>
                              <li><img src="/image/location2.svg" alt="Restaurant" /> {event.event_location}</li>
                            </ul>
                          </div>
                        </div>
                      ))}


                    </Slider>
                  </div>
                  <div className="top-handymans mt-40" data-aos="fade-down">
                    <div className="title">
                      <div className="d-flex align-items-center justify-content-between mb-4">
                        <h3>{businessPageTitle}</h3>
                        <Link href="/business" className="text-link">View More</Link>
                      </div>
                    </div>
                    <Slider {...topSixs} className="accommodation-slider">
                      {homeBusiness.map((accommodation, index) => (
                        <div className="items" key={index}>
                          <div className="article-bx">
                            <div className="card-img">
                              <Link href={`/business/${accommodation.business_url}`}>
                                <img src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${accommodation.business_image}`} alt={accommodation.business_name} className="img-fluid" />
                              </Link>
                              {(accommodation.payment_status) == "paid" && (
                                <span className="featured-badge">Featured</span>
                              )}
                            </div>
                            <div className="article-caption">
                              <Link href={`/business/${accommodation.business_url}`}>
                                <h6 className="d-flex align-items-center justify-content-between">{accommodation.business_name}
                                  <span className="btn btn-theme btn-sm-2" onClick={(e) => { e.preventDefault(); handleNativeShare(); }}>
                                    <i className="fas fa-share-alt"></i>
                                  </span>
                                </h6>
                                <div>
                                </div>

                                <span><img src="/image/fluent_location.svg" />{accommodation.business_address}</span>
                                {/* <span><i className="fas fa-star" /> <b>4.4</b> (240 Ratings)</span> */}
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="profesion my-80">
          <div className="container">
            <div className="row">
              <div className="col-12 col-lg-12">
                <div className="title" data-aos="fade-up">
                  <span className="title-tag">Profession</span>
                  <h2>Explore Profesion Northern Territory</h2>
                </div>
                <div className="filter-tab mb-40">

                  {/* Buttons */}
                  <div className="filter-button my-40 justify-content-start">
                    {[
                      { business_category_id: "All", business_category_name: "All" },
                      ...businessProfessionCategoryAll
                    ].map((cat) => (
                      <button
                        key={String(cat.business_category_id)}
                        className={`btn ${activeExploreTab === String(cat.business_category_id) ? "active" : ""
                          }`}
                        onClick={() =>
                          setActiveExploreTab(String(cat.business_category_id))
                        }
                      >
                        {cat.business_category_name}
                      </button>
                    ))}
                  </div>

                  {/* Cards */}
                  <div className="row row-gap-4">
                    {filteredprofession.map((item) => (
                      <div key={item.business_id} className="col-12 col-md-6">
                        <div className="card card-bx grayBg border-0 rounded-3 p-3">
                          <div className="profesion-top d-flex justify-content-between gap-3 pb-0 mb-0 border-0 h-100">
                            <div className="profesion-user">
                              <img src={`${process.env.NEXT_PUBLIC_API_URL}/image/business/${item.business_image}`} width="80px" />
                            </div>
                            <div className="user-name d-flex align-items-center gap-2 flex-wrap">
                              <div>
                                  <h5>{item.business_name}</h5>
                                  {(item.payment_status) == "paid" && (
                                    <span className="featured-badge">Featured</span>
                                  )}
                                  <div className="profesion-contact d-flex gap-2 mt-2">
                                    <a href="#"><img src="/image/call_icon.png" /></a>
                                    <a href="#"><img src="/image/email.png" /></a>
                                  </div>
                              </div>
                              <ul className="list-unstyled profesion-detail mb-0">
                                <li>
                                  {/* <img src="/image/fluent_location.svg" /> */}
                                  {item.business_address}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* <div className="cta-box red-earth" data-aos="fade-down">
                  <img src={`http://localhost:3000/image/banner/${ctabannerImage}`} alt="Restaurant" className="img-fluid" />
                  <div className="cta-caption">
                    <h2>{ctaPagetitle}</h2>
                    <a href="/contact" className="btn theme-white d-inline-flex text-uppercase">Explore now</a>
                  </div>
                </div> */}
              </div>
              <div className="col-12">
                <div className="blog">
                  <div className="title mb-3" data-aos="fade-up">
                    <span className="title-tag">Blog & Article</span>
                    <h2>Latest News</h2>
                  </div>
                  <div className="row row-gap-4">
                    {allBlogs.map((blog, index) => (
                      <div className="col-12 col-sm-6 col-md-6" key={index}>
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

                <div className="social-event mt-4">
                  <div className="title" data-aos="fade-up">
                    <div className="d-flex align-items-center justify-content-between">
                      <h3>Get Social Insights</h3>
                      <Link href="#" className="text-link">View More</Link>
                    </div>
                  </div>
                  <ul className="list-unstyled d-flex flex-wrap row-gap-3 social-event-list justify-content-between">
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                    <li data-aos="fade-down"><a href="#"><img src="/image/card-article-img1.jpg" alt="" className="img-fluid" /> <span className="hover"><i className="fab fa-instagram" /></span></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="discount-sec overflow-hidden">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="title text-center" data-aos="fade-up">
                  <span className="title-tag">Coupons &amp; Vouchers</span>
                  <h2>{discountPagetitle}</h2>
                </div>
              </div>
            </div>
            <div className="row mt-40 row-gap-4">
              <div className="col-12 col-md-6">
                <div className="discount-bx dard-pink-gradient d-flex align-items-center food h-100" data-aos="fade-left">
                  <div class="deco-circle deco-1"></div>
                  <div class="deco-circle deco-2"></div>
                  <div className="discount-caption w-100 pe-3">
                    {/* <span><img src="/image/discount-icon.svg" /></span> */}
                    <div dangerouslySetInnerHTML={{ __html: discountPageDescriptionOne }}>
                    </div>
                    <div class="card-right">
                      <span class="food-emoji" aria-hidden="true">🍔</span>
                    </div>
                    <div class="card-bottom">
                      <span class="validity-badge"><i class="ti ti-clock" aria-hidden="true"></i> {discountPagetitleOne}</span>
                      <button class="claim-btn" onclick="sendPrompt">Claim Now ↗</button>
                    </div>
                  </div>
                  {/* <div className="right-img"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/banner/${discountbannerImageOne}`} alt="" className="img-fluid" /></div> */}
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="discount-bx dard-blue-gradient d-flex align-items-end service h-100" data-aos="fade-right">
                  <div class="deco-circle deco-1"></div>
                  <div class="deco-circle deco-2"></div>
                  <div className="discount-caption w-100 pe-3">
                    {/* <span><img src="/image/discount-icon.svg" /></span> */}
                    <div dangerouslySetInnerHTML={{ __html: discountPageDescriptionTwo }}>
                    </div>
                    <div class="card-right">
                      <span class="food-emoji" aria-hidden="true">🏨</span>
                    </div>
                    <div class="card-bottom">
                      <span class="validity-badge"><i class="ti ti-clock" aria-hidden="true"></i> {discountPagetitleTwo}</span>
                      <button class="claim-btn" onclick="sendPrompt">Claim Now ↗</button>
                    </div>
                  </div>
                  {/* <div className="right-img"><img src={`${process.env.NEXT_PUBLIC_API_URL}/image/banner/${discountbannerImageTwo}`} alt={discountPagetitleTwo} className="img-fluid" /></div> */}
                </div>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>

    </>
  );
}
