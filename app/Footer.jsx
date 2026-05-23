import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import useAxiosInstances from "@/config/axios.config";
const Footer = () => {
  const { axios } = useAxiosInstances();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      const response = await axios.post('front/subscribe', {
        email
      });
      toast.success(response.data.message);
      setEmail('');
    } catch (error) {
      console.log("Error===>", error);
      const msg = error.response?.data?.message || "Error";
      let fieldErrors = {};

      if (msg.toLowerCase().includes("email")) {
        fieldErrors.email = msg;
      }
      setErrors(fieldErrors);
      // toast.error(msg);
    }
  }

  // CTA Data =============>
  
    const [ctaPagetitle, setCTAPageTitle] = useState("");
    const [ctaPageDescription, setCTAPageDescriprion] = useState("");

    useEffect(() => {
      const fetchPage = async () => {
        try {
          const response = await axios.get("front/page-detail/7");
          setCTAPageTitle(response.data.data.page_title);
          setCTAPageDescriprion(response.data.data.page_description);
  
  
        } catch (error) {
          console.log("Error====>", error);
        }
      };
  
      fetchPage();
    }, []);
    const [ctabannerImage, setCTABannerImage] = useState("");
    useEffect(() => {
      const fetchBanner = async () => {
        try {
          const response = await axios.get("front/banner-detail/7");
          setCTABannerImage(response.data.data.banner_image);
  
  
        } catch (error) {
          console.log("Error====>", error);
        }
      };
  
      fetchBanner();
    }, []);
    // CTA Data =============>
       const [businessCategory, setBusinessCategory] = useState([]);
    useEffect(() => {
      const fetchcategory = async () => {
        try {
          const response = await axios.get("front/business-category");
          setBusinessCategory(response.data.data);
  
  
        } catch (error) {
          console.log("Error====>", error);
        }
      };
  
      fetchcategory();
    }, []);

    // Business Category==============>

  
  return (
    <>
      <footer className="mt-80">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="cloud-effect mb-4 pb-lg-4" data-aos="fade-up">
                <div className="cta-box">
                  <img src={`${process.env.NEXT_PUBLIC_API_URL}/image/banner/${ctabannerImage}`}  alt="Restaurant" className="img-fluid" />
                  <div className="cta-caption">
                    <div className='d-flex justify-content-around align-items-center w-100 captionBx h-100'>
                      <div className='captionText'> 
                        <h2>{ctaPagetitle}</h2>
                        <p dangerouslySetInnerHTML={{ __html: ctaPageDescription }}></p>
                        <a href="/contact" className="btn theme-white text-uppercase d-inline-flex"><img src="/image/rocket.svg" />List My Business</a>
                      </div>
                      <div className='captionImg'>
                        <img src='/image/ownBusiness.png' alt='' />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer">
            <div className='mb-40 newsLetter'>
              <div className="row row-gap-4 justify-content-between">
                <div className="col-12 col-md-12 col-lg-6">
                  <div className="title">
                    <h2>Be the first to know subscribe the <em className='theme-color'>latest newsletter</em></h2>
                  </div>
                </div>
                <div className="col-12 col-md-12 col-lg-5">
                  <div className="news-letter d-none d-md-block">
                    <form onSubmit={handleSubmit} className="form-newsletter">
                      <div className="form-group">
                        <i className="far fa-envelope" />
                        <input
                          type="email"
                          placeholder={errors.email ? errors.email : "Enter Your Email"}
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors({ ...errors, email: "" });
                          }}
                          className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        />
                      </div>
                      <button type='submit' className="btn btn-theme rounded-5">Subscribe</button>
                    </form>
                    <ToastContainer
                      position="top-center"
                      autoClose={3000}
                      hideProgressBar={false}
                      newestOnTop={false}
                      closeOnClick
                      rtl={false}
                      pauseOnFocusLoss
                      draggable
                      pauseOnHover
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="row row-gap-4">
              <div className="col-12 col-md-12 col-lg-4">
                <div className="f-logo mb-40">
                  <div className="title">
                    <h2>Logo</h2>
                    <p>Find great places to stay, eat, shop, or visit from our partners and local experts.</p>
                  </div>
                </div>
                <div className="f-social f-nav d-none d-md-block">
                  <h5><span>/</span> Follow Us</h5>
                  <ul className="social-list">
                    <li><a href="#"><img src="/image/social-facebook.svg" /></a></li>
                    <li><a href="#"><img src="/image/social-instagram.svg" /></a></li>
                    <li><a href="#"><img src="/image/social-twitter.svg" /></a></li>
                    <li><a href="#"><img src="/image/social-linkedin.svg" /></a></li>
                  </ul>
                </div>
                <div className="news-letter d-md-none">
                  <div className="title">
                    <h2>Be the first to know <br /> subscribe the latest newsletter</h2>
                  </div>
                  <form className="form-newsletter">
                    <div className="form-group">
                      <i className="far fa-envelope" />
                      <input type="email" placeholder="Enter Your Email" />
                    </div>
                    <button className="btn btn-theme rounded-5">Subscribe</button>
                  </form>
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-4 col-xl-3 ps-xl-5">
                <div className="f-nav ps-xxl-3 d-flex gap-60">
                  <div className="nav-bx">
                    <h5><span>/</span> Company</h5>
                    <ul className="nav-list">
                      <li><Link href="/">Home</Link></li>
                      <li><Link href="/about">About</Link></li>
                      <li><Link href="/faq">Faq</Link></li>
                      <li><Link href="/blog">Blogs</Link></li>
                      <li><Link href="/contact">Contact Us</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-4 col-xl-5">
                <div className="f-nav">
                   <div className="nav-bx">
                    <h5><span>/</span> Explore</h5>
                    <ul className="nav-list width-50">
                      {businessCategory.map((Category)=>(
                        <li key={Category.business_category_id}><Link href={`/category/${Category.business_category_url}`}>{Category.business_category_name}</Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-4 col-xl-4">
                <div className="f-social f-nav d-md-none">
                  <h5><span>/</span> Follow Us</h5>
                  <ul className="social-list">
                    <li><a href="#"><img src="/image/social-facebook.svg" /></a></li>
                    <li><a href="#"><img src="/image/social-instagram.svg" /></a></li>
                    <li><a href="#"><img src="/image/social-twitter.svg" /></a></li>
                    <li><a href="#"><img src="/image/social-linkedin.svg" /></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="copyright">
            <div className="row">
              <div className="col-12">
                <div className="note_message">
                  <p style={{ fontSize: 16, margin: 0, color: '#585858', padding: '0 0 10px', lineHeight: 'normal' }}>This website is a digital asset owned and operated by Global Genie Marketing and IT Services (ABN: 28 676 213 844), headquartered in Darwin, NT. Global Genie specializes in marketing and IT solutions for the skip bin and waste management industry across Australia.</p>
                </div>
              </div>
              <div className="col-12 col-lg-8 text-center text-md-start">
                <p>Copyright © 2026 Genie Skip Bins. All rights reserved.  Design, Developed and SEO by. <a href="https://www.globalgenie.com.au/"><img src="/image/globalgenie.png" /></a></p>
              </div>
              <div className="col-12 col-lg-4">
                <ul className="list-unstyled d-flex align-items-center justify-content-center justify-content-md-end mb-0">
                  <li><Link href="/terms-conditions">Terms &amp; Conditions</Link></li>
                  <li><Link href="privacy-policy">Privacy Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </footer>

    </>
  )
}

export default Footer
