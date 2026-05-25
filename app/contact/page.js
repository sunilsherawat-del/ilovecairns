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

                <section className="inner-banner" style={{ background: 'url(/image/bannerContact.jpg) no-repeat center center / cover' }}>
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
                                <div className="contactWrapper">
                                    <div className="contactInfo">
                                        <div className="welcomeInfo text-center mb-4">
                                            <h2>Contact Us</h2>
                                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque saepe tempore officiis numquam facere maxime quo vitae</p>
                                        </div>
                                    </div>
                                    <div className="contactBx">
                                        <div className="request-callback">
                                            <form onSubmit={handleSubmit}>
                                                <div className="form-group">
                                                    <div className="input-bx">
                                                        <input type="text" placeholder="Your Name" name="name" className="form-control" onChange={(e) => setName(e.target.value)}/>
                                                        {errors.name && <small className="text-danger">{errors.name}</small>}
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <div className="input-bx">
                                                        <input type="email" placeholder="Email" name="email" className="form-control" onChange={(e) => setEmail(e.target.value)} />
                                                        {errors.email && <small className="text-danger">{errors.email}</small>}
                                                    </div>
                                                </div>
                                                <div className="form-group">
                                                    <div className="input-bx">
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
                </section>
                <div className="map">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3757.5246298810544!2d75.74433740859594!3d26.894065876560894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db46e83bfef3d%3A0x143465d12beda69c!2sJagvimal%20Consultants%20%7C%20Study%20Abroad%20Consultants%20in%20Jaipur%20%26%20IELTS%2C%20PTE!5e1!3m2!1sen!2sin!4v1779538318924!5m2!1sen!2sin"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        title="Google Map"
                    ></iframe>
                </div> 
                <Footer />
            </div>

        </>
    )
}

export default page
