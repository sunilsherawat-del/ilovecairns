"use client";
import React from 'react'
import Navigation from '../Navigation'
import Footer from '../Footer'
import Aosinit from "../AOSInit"
import Toplink from '../Links';

const page = () => {
    return (
        <>
            <div>
                {/*header*/}
                 <Toplink />
                <Aosinit />
                {/*header*/}
                <Navigation />
                <section className="inner-banner about-banner" style={{ background: 'url(/image/bannerAbout.jpg) no-repeat center center / cover' }}>
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12 col-lg-7 text-center pt-4">
                                <h1 className="mb-3">Connecting NT – One Local Business at a Time</h1>
                                <p className="text-white">ilovent is Darwin’s trusted, home‑grown business directory. Built by locals, for locals – making it easier to find, support, and grow Top End businesses.</p>
                                <a href="#" className="btn btn-theme rounded-3 me-2">Explore Darwin Businesses</a>
                                <a href="#" className="btn btn-theme rounded-3">List Your Business Free</a>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="inner-shadow" />
                <section className="about my-80">
                    <div className="container">
                        <div className="row row-gap-4">
                            <div className="col-12 col-lg-6">
                                <div className="title mb-3">
                                    <h2>Our Story</h2>
                                </div>
                                <div className="description">
                                    <p>Ilovent started with a simple observation: Darwin is unlike anywhere else in Australia. We have a unique, tight‑knit community, a tropical rhythm, and businesses that deserve better than generic, city‑centric directories.</p>
                                    <p>Too often, local owners told us they felt lost among big‑city listings or outdated information. And locals told us it was hard to know which businesses were truly Darwin‑based, trusted, and open.</p>
                                    <p>So we built ilovent – a dedicated Darwin business directory that puts transparency, accuracy, and community first. From Coolalinga to Cullen Bay, Palmerston to Parap, we’re here to make local connections easy.</p>
                                </div>
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="imgBx rounded-5 overflow-hidden">
                                    <img src="/image/business_category3.jpg" className="img-fluid" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="mision mb-80">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12 mb-40 text-center">
                                <div className="title">
                                    <span className="title-tag">Mission &amp; Values</span>
                                    <h2>Our Mission &amp; Values</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4">
                            <div className="col-12 col-lg-6">
                                <div className='bg-white cardMission rounded-5'>
                                    <div className='flexDiv'>
                                        <span className="mission_icon"><img src="/image/missionIcon.png" alt="Mission" /></span>
                                        <div className="title mb-3">
                                            <small>Purpose</small>
                                            <h3>Our Mission</h3>
                                        </div>
                                    </div>
                                    <div className="description">
                                        <p>To help Darwin residents and visitors discover the best local businesses – and to help those businesses thrive through simple, fair, and effective online visibility.</p>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos, minima consequuntur. Quod quisquam enim exercitationem mollitia pariatur, sit sed cupiditate qui molestiae culpa minus itaque adipisci, id expedita quidem repellat!</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className='bg-white cardMission rounded-5'>
                                    <div className='flexDiv'>
                                        <span className="mission_icon"><img src="/image/visionIcon.png" alt="vision" /></span>
                                        <div className="title mb-3">
                                            <small>Principles</small>
                                            <h3>Our Values</h3>
                                        </div>
                                    </div>
                                    <div className="description">
                                        <ul className="list-unstyled checkList">
                                            <li><strong>Local first –</strong> We prioritise genuine Darwin businesses. No national chains unless they have a strong local footprint.</li>
                                            <li><strong>Trust &amp; accuracy –</strong> Every listing is checked. We verify contact details, locations, and relevance to Darwin.</li>
                                            <li><strong>Ease of use –</strong> Search, filter by suburb or category, and contact a business in two clicks.</li>
                                            <li><strong>Community growth –</strong> A portion of our revenue supports small Darwin events, markets, and business networking.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="advantage my-80">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="title text-center mb-40">
                                    <span className="title-tag">Why Northern</span>
                                    <h2>Why Northern Territory ?</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row mb-40 align-items-center justify-content-between">
                            <div className="col-12 col-lg-6">
                                <div className="title mb-4">
                                    <h2>The Local Advantage</h2>
                                </div>
                                <div className="description">
                                    <p>Darwin is a place like no other. We have the Wet and the Dry, a booming defence and tourism sector, and some of Australia’s most resilient entrepreneurs. But local businesses face unique challenges – seasonal cash flow, high competition from interstate online stores, and a lack of affordable local advertising.</p>
                                    <ul className="list-unstyled checkList">
                                        <li>Nightcliff Markets</li>
                                        <li>Fannie Bay Shops</li>
                                        <li>Casuarina Hub</li>
                                        <li>Palmerston Central</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-12 col-lg-5">
                                <div className="imgBx rounded-4 overflow-hidden">
                                    <img src="/image/business_category5.jpg" className="img-fluid"  />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="joinUs">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="joinCta">
                                    <div className="title">
                                        <span className="title-tag">Join Us</span>
                                        <h2 className='text-white mb-3'>Let’s Grow NT Together</h2>
                                        <p>Add your business for free (or upgrade to a premium spotlight listing). No lock‑in contracts. No hidden fees.</p>
                                        <p>Start exploring the best of Darwin. From tradies to hairdressers, restaurants to real estate agents – it’s all here.</p>
                                    </div>
                                    <div className='d-flex gap-3 mt-40'>
                                        <a href="#" className="btn btn-theme rounded-3">Add Your Business Now</a>
                                        <a href="#" className="btn btn-theme rounded-3">Browse Darwin Businesses</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="howIt my-80">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12 col-lg-8 text-center mb-40">
                                <div className="title mb-3">
                                    <span className="title-tag">How Works</span>
                                    <h2>How ilovent Works</h2>
                                </div>
                                <p>Every listing is manually checked. We look for a Darwin street address, active phone number, and legitimate local operations. Fake or spam listings are removed immediately.</p>
                            </div>
                        </div>
                        <div className="row row-gap-4 flex-row-reverse align-items-center">
                            <div className="col-12 col-lg-6">
                                <div className="card howWork border-0 py-0">
                                    <h3><strong>For users</strong> (finding a business)</h3>
                                    <ul className="list-unstyled checkList mb-0">
                                        <li>Go to the homepage or search box.</li>
                                        <li>Type a keyword (e.g., “plumber”) or select a suburb.</li>
                                        <li>Browse verified listings, read reviews, and see contact/opening hours.</li>
                                        <li>Call, email, or visit – directly, with no middleman.</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="imgBx">
                                    <img src='/image/aboutUser.jpg' alt='Mision' width="100%" />
                                </div>
                            </div>
                        </div>

                        <div className="row row-gap-4 mt-40 align-items-center">
                            <div className="col-12 col-lg-6">
                                <div className="card howWork border-0 py-0">
                                    <h3><strong>For users</strong> (finding a business)</h3>
                                    <ul className="list-unstyled checkList mb-0">
                                        <li>Go to the homepage or search box.</li>
                                        <li>Type a keyword (e.g., “plumber”) or select a suburb.</li>
                                        <li>Browse verified listings, read reviews, and see contact/opening hours.</li>
                                        <li>Call, email, or visit – directly, with no middleman.</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="imgBx">
                                    <img src='/image/aboutowner.jpg' alt='Vision' width="100%"  />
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
