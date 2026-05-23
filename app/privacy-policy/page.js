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
                <Navigation />
                    <section className="inner-banner" style={{ background: 'url(/image/profession-listing.png) no-repeat center center / cover' }}>
                        <div className="container">
                            <div className="row">
                                <div className="col-12 text-center">
                                    <h1>Privacy Policy</h1>
                                </div>
                            </div>
                        </div>
                    </section>
                    <div className="inner-shadow" />
                    <section className="content-page my-80">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="description">
                                        <h2>What is Lorem Ipsum?</h2>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                                        <h5>What is Lorem Ipsum?</h5>
                                        <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.</p>
                                        <ul>
                                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                                            <li>Cras nec velit in erat ullamcorper lobortis.</li>
                                            <li>Morbi sit amet ipsum maximus, semper metus et, laoreet lacus.</li>
                                            <li>Integer tincidunt orci sollicitudin, ornare purus non, venenatis enim.</li>
                                            <li>Integer id tortor finibus, vestibulum sem vitae, feugiat ipsum.</li>
                                            <li>Proin posuere ante sit amet est lacinia volutpat.</li>
                                        </ul>
                                        <h5>What is Lorem Ipsum?</h5>
                                        <p>We understand how important it is to protect your personal information. We recognise that any personal information we collect about you will only be used for the purposes we have collected it for or as allowed under the law. It is important to us that you are confident that any personal information we hold about you will be treated in a way which ensures protection of your personal information.</p>
                                        <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or <strong>non-characteristic words</strong> etc.</p>
                                        <h5>What is Lorem Ipsum?</h5>
                                        <p>All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.</p>
                                        <ul>
                                            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                                            <li>Cras nec velit in erat ullamcorper lobortis.</li>
                                            <li>Morbi sit amet ipsum maximus, semper metus et, laoreet lacus.</li>
                                            <li>Integer tincidunt orci sollicitudin, ornare purus non, venenatis enim.</li>
                                            <li>Integer id tortor finibus, vestibulum sem vitae, feugiat ipsum.</li>
                                            <li>Proin posuere ante sit amet est lacinia volutpat.</li>
                                        </ul>
                                        <h5>What is Lorem Ipsum?</h5>
                                        <p>All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures,</p>
                                        <h5>What is Lorem Ipsum?</h5>
                                        <p>If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.</p>
                                        <h5>What is Lorem Ipsum?</h5>
                                        <p>If any provision of these terms and conditions shall be deemed unlawful, void or for any reason unenforceable, then that provision shall be deemed severable from these terms and conditions and shall not affect the validity and enforceability of any remaining provisions.</p>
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
