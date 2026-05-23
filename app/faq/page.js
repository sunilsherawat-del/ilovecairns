"use client";
import React, { useEffect, useState } from 'react'
import Navigation from '../Navigation'
import Footer from '../Footer'
import Aosinit from "../AOSInit"
import Toplink from '../Links';
import useAxiosInstances from '@/config/axios.config';

const page = () => {
    const { axios } = useAxiosInstances();
    const [allFaq, setFaq] = useState([]);

    useEffect(() => {
        const fatchFaq = async () => {
            try {
                const response = await axios.get('front/faq');
                setFaq(response.data.data)
            } catch (error) {
                console.log("Error====>", error);
            }

        }
        fatchFaq();
    }, [])
    return (
        <>
            <div>
                {/*header*/}
                <Toplink />
                <Aosinit />
                {/*header*/}
                <Navigation />
                <section className="inner-banner" style={{ background: 'url(/image/profession-listing.png) no-repeat center center / cover' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <nav aria-label="breadcrumb">
                                    <ol className="breadcrumb justify-content-center">
                                        <li className="breadcrumb-item"><a href="#">Home</a></li>
                                        <li className="breadcrumb-item active" aria-current="page">Faq</li>
                                    </ol>
                                </nav>
                                <h1>Faqs</h1>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="inner-shadow" />
                <section className="faq my-100">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="title mb-80 text-center blue_light_effect">
                                    <span className="title-tag">FAQ’s</span>
                                    <h2>Frequently Asked Questions</h2>
                                </div>
                                <div className="faq-sect red_light_effect">
                                    <div className="accordion" id="accordionLeft">
                                        {allFaq.map((faq) => (
                                            <div className="accordion-item">
                                                <p className="accordion-header" id="headingOne">
                                                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                                                        {faq.question}
                                                    </button>
                                                </p>
                                                <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionLeft">
                                                    <div className="accordion-body">
                                                        {faq.answer}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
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
