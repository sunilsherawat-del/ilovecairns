"use client";
import React, { useEffect, useState } from 'react'
import Navigation from '../Navigation'
import Footer from '../Footer'
import Aosinit from "../AOSInit"
import Toplink from '../Links';
import { ToastContainer, toast } from "react-toastify"
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
     const [name, setName] = useState('');
        const [email, setEmail] = useState('');
        const [phone, setPhone] = useState('');
        const [message, setMessage] = useState('');
        const [errors, setErrors] = useState({});
        const handleSubmit = async (e) => {
            e.preventDefault();
            try {
                const response = await axios.post(
                    'front/contact',
                    {
                        name,
                        email,
                        phone,
                        message
                    }
                );
                toast.success(response.data.message);
                setName(''); setEmail(''); setErrors({});
            } catch (error) {
                const msg = error.response?.data?.message || "Error";
    
                let fieldErrors = {};
    
                if (msg.toLowerCase().includes("name")) {
                    fieldErrors.name = msg;
                } else if (msg.toLowerCase().includes("email")) {
                    fieldErrors.email = msg;
                }
                else if (msg.toLowerCase().includes("phone")) {
                    fieldErrors.email = msg;
                }
    
                setErrors(fieldErrors);
                // toast.error(msg);
            } 
        }

    return ( 
        <>
            <div>
                <Toplink />
                <Aosinit />
                {/* {/header/} */}
                <Navigation />
                {/* {/inner banner section/} */}

                <section className="inner-banner" style={{ background: 'url(/image/profession-listing.png) no-repeat center center / cover' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb justify-content-center">
                                        <li className="breadcrumb-item"><a href="#">Home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">Contact Us</li>
                                    </ol>
                                </nav>
                                <h1>Contact</h1>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="inner-shadow" />
                <section className="py-80">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12 col-lg-11 col-xl-10">
                                <div className="loginWrapper">
                                    <div className="loginBx bg-white">
                                        <div className="loginInfo">
                                            <div className="welcomeInfo">
                                                <h2>Contact Us</h2>
                                                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque saepe tempore officiis numquam facere maxime quo vitae</p>
                                            </div>
                                            <div className="f-social f-nav">
                                                <h5><span>/</span> Follow Us</h5>
                                                <ul className="social-list">
                                                    <li><a href="#"><img src="/image/social-facebook.svg" /></a></li>
                                                    <li><a href="#"><img src="/image/social-instagram.svg" /></a></li>
                                                    <li><a href="#"><img src="/image/social-twitter.svg" /></a></li>
                                                    <li><a href="#"><img src="/image/social-linkedin.svg" /></a></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="ContactBx">
                                            <div className="request-callback">
                                                <form onSubmit={handleSubmit}>
                                                    <div className="form-group">
                                                        <div className="input-bx">
                                                            <span className="icon"><img src="/image/user-icon.svg"  /></span>
                                                            <input type="text" placeholder="Your Name" name="name" className="form-control" onChange={(e) => setName(e.target.value)}/>
                                                            {errors.name && <small className="text-danger">{errors.name}</small>}
                                                        </div>
                                                    </div>
                                                    <div className="form-group">
                                                        <div className="input-bx">
                                                            <span className="icon"><img src="/image/email-icon.svg"  /></span>
                                                            <input type="email" placeholder="Email" name="email" className="form-control" onChange={(e) => setEmail(e.target.value)} />
                                                            {errors.email && <small className="text-danger">{errors.email}</small>}
                                                        </div>
                                                    </div>
                                                    <div className="form-group">
                                                        <div className="input-bx">
                                                            <span className="icon"><img src="/image/call-icon.svg"  /></span>
                                                            <input type="tel" placeholder="Phone" name="phone" className="form-control" onChange={(e) => setPhone(e.target.value)} />
                                                            {errors.phone && <small className="text-danger">{errors.phone}</small>}
                                                        </div>
                                                    </div>
                                                    <div className="form-floating mb-3 form-icon user">
                                                        <textarea  id="Message" placeholder="Your Message" rows={4} defaultValue={""} onChange={(e) => setMessage(e.target.value)} />
                                                    </div>
                                                    <button type="submit" className="btn btn-theme-gradient mt-2">Submit</button>
                                                </form>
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
