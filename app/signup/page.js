"use client";
import React, { useEffect, useState } from 'react'
import Toplink from '../Links'
import AOSInit from '../AOSInit'
import { ToastContainer, toast } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';
import { useRouter } from 'next/navigation';
import useAxiosInstances from '@/config/axios.config';
function page() {
    const { axios } = useAxiosInstances();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [createpassword, setCreatePassword] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const route = useRouter();
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(
                'front/singup',
                {
                    name,
                    email,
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

            setErrors(fieldErrors);
            // toast.error(msg);
        } finally {
            setLoading(false);
        }
    }

    const handleSubmitLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post(
                'front/login',
                { password, email }
            );

            // console.log(response.data.user)

            toast.success(response.data.message);
            sessionStorage.setItem("token", response.data.token);
            ;
            // console.log("LOGIN RESPONSE:", response.data);
            if (response.data.user?.id) {
                sessionStorage.setItem("userId", response.data.user.id);
                sessionStorage.setItem("userName", response.data.user.name)
                //   console.log("Redirecting to:", `/admin/user/dashboard/${response.data.user.id}`);
                setTimeout(() => {
                    route.push(`/admin/user/dashboard/${response.data.user.id}`);
                }, 2000)
            }
            setPassword('');
            setEmail('');
            setErrors({});

        } catch (error) {
            const msg = error.response?.data?.message || "Error";

            let fieldErrors = {};

            if (msg.toLowerCase().includes("email")) {
                fieldErrors.email = msg;
            } else if (msg.toLowerCase().includes("password")) {
                fieldErrors.password = msg;
            } else {
                toast.error(msg);
            }

            setErrors(fieldErrors);
        } finally {
            setLoading(false);
        }
    };


    const handleForgetPassword = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('front/forget-password', {
                email,
                password,
                createpassword
            })
            toast.success(response.data.message);
        } catch (error) {
            const msg = error.response?.data?.message || "Something went wrong";

            let fieldErrors = {};

            if (msg.toLowerCase().includes("email")) {

                fieldErrors.email = msg;

            } else if (msg.toLowerCase().includes("create")) {

                fieldErrors.createpassword = msg;

            } else if (
                msg.toLowerCase().includes("confirm") ||
                msg.toLowerCase().includes("match")
            ) {

                fieldErrors.password = msg;

            } else {

                toast.error(msg);
            }

            setErrors(fieldErrors);
        }
    }
        const [activeForm, setActiveForm] = useState("create");
    const showCreate = () => setActiveForm("create");
    const showLogin = () => setActiveForm("login");
    const showReset = () => setActiveForm("reset");
    useEffect(() => {

    setName('');
    setEmail('');
    setPassword('');
    setCreatePassword('');
    setErrors({});

}, [activeForm]);


    return (
        <>
            <div>
                <Toplink />
                <AOSInit />

                <section className="loginRegister">
                    <div className="container-fluid g-0 h-100">
                        <div className="row justify-content-center g-0 h-100">
                            <div className="col-12 h-100">
                                <div className="loginWrapper h-100">
                                    <div className={`loginBx ${activeForm === "login" ? "active" : ""} h-100`}>
                                        <div className="loginInfo text-center dard-blue-gradient">
                                            <div className='containerWidth'>
                                                <div className="loginLogo text-white">Logo</div>
                                                <div className="welcomeInfo">
                                                    <h2 className='text-white'>Welcome</h2>
                                                    <p className='text-white'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque saepe tempore officiis numquam facere maxime quo vitae</p>
                                                </div>
                                                <div className="text-center">
                                                    <a href="/" className="btn theme-white text-uppercase d-inline-flex"><img src="/image/rocket.svg" /> Home</a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="loginDetail">
                                            <div className='containerWidth'>
                                                <div
                                                    className="formField"
                                                    id="createAccountForm"
                                                    style={{ display: activeForm === "create" ? "block" : "none" }}
                                                >
                                                    <h3>Create Account</h3>
                                                    <form onSubmit={handleSubmit} className="resetForm" autoComplete="off">
                                                        <div className="form-floating mb-3 form-icon user">
                                                            <input type="text" className="form-control" id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" />
                                                            <label htmlFor="name">Full Name</label>
                                                            {errors.name && <small className="text-danger">{errors.name}</small>}
                                                        </div>
                                                        <div className="form-floating mb-3 form-icon user">
                                                            <input type="email" className="form-control" id="emailCreate" placeholder="Email address"  autoComplete="new-email" value={email} onChange={(e) => setEmail(e.target.value)} />
                                                            {errors.email && <small className="text-danger">{errors.email}</small>}
                                                            <label htmlFor="emailCreate">Email address</label>
                                                        </div>
                                                        <div className="form-group d-flex justify-content-between">
                                                            <div className="checkboxForm">
                                                                <input id="two" type="checkbox" />
                                                                <label htmlFor="two">
                                                                    <span />
                                                                    Lorem ipsum dolor
                                                                </label>
                                                            </div>
                                                            <span className="text-white fw-600 loginAlready" onClick={showLogin}>Already Have Account?</span>
                                                        </div>
                                                        <div className="text-center mt-4">
                                                            <button
                                                                type="submit"
                                                                className="btn theme-white text-uppercase d-inline-flex"
                                                                disabled={loading}
                                                            >
                                                                {loading ? "Submit..." : "Submit"}
                                                            </button>
                                                        </div>
                                                    </form>
                                                </div>
                                                <div
                                                    className="formField"
                                                    id="loginForm"
                                                    style={{ display: activeForm === "login" ? "block" : "none" }}
                                                >
                                                    <h3>Login Credentials</h3>
                                                    <form onSubmit={handleSubmitLogin} autoComplete="off">
                                                        <div className="form-floating mb-3 form-icon user">
                                                            <input type="email" className="form-control" id="emailCreate" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                                                            {errors.email && <small className="text-danger">{errors.email}</small>}
                                                            <label htmlFor="email">Email address</label>
                                                        </div>
                                                        <div className="form-floating form-icon password mb-3">
                                                            <input
                                                                type="password"
                                                                className="form-control"
                                                                id="password"
                                                                placeholder="Password"
                                                                value={password}
                                                                onChange={(e) => setPassword(e.target.value)}
                                                            />

                                                            {errors.password && (
                                                                <small className="text-danger">{errors.password}</small>
                                                            )}
                                                            <label htmlFor="password">Password</label>
                                                        </div>
                                                        <div className="form-group d-flex justify-content-between">
                                                            <div className="checkboxForm">
                                                                <input id="one" type="checkbox" />
                                                                <label htmlFor="one">
                                                                    <span />
                                                                    Lorem ipsum dolor
                                                                </label>
                                                            </div>
                                                            <span id="resetPassword" className="text-white text-underline" onClick={showReset} >Forget Password?</span>
                                                        </div>
                                                        <div className="text-center mt-4">
                                                            <button onClick={showLogin} type="submit" className="btn theme-white text-uppercase d-inline-flex">Submit</button>
                                                        </div>
                                                        <div className="text-center mt-4"><span
                                                            id="createAcount"
                                                            className="createLink text-white text-underline"
                                                            onClick={showCreate}
                                                        >Don't Have any account?</span></div>
                                                    </form>
                                                </div>
                                                <div
                                                    className="formField"
                                                    id="resetForm"
                                                    style={{ display: activeForm === "reset" ? "block" : "none" }}
                                                >
                                                    <a href="#" className="backToLogin text-white" onClick={showLogin}><i className="far fa-long-arrow-left" /> Back</a>
                                                    <h3>Password Reset</h3>
                                                    <form onSubmit={handleForgetPassword} className="resetForm" autoComplete="off">
                                                        <div className="form-floating mb-3 form-icon user">
                                                            <input type="email" className="form-control" id="resetEmail" name='email' placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                                                            <label htmlFor="resetEmail">Email address</label>
                                                            {errors.email && <small className="text-danger">{errors.email}</small>}
                                                        </div>
                                                        <div className="form-floating mb-3 form-icon user">
                                                            <input
                                                                type="password"
                                                                name="createpassword"
                                                                className="form-control"
                                                                placeholder="New password"
                                                                value={createpassword}
                                                                onChange={(e) => setCreatePassword(e.target.value)}
                                                            />

                                                            {errors.createpassword && (
                                                                <small className="text-danger">
                                                                    {errors.createpassword}
                                                                </small>
                                                            )}
                                                            <label htmlFor="newPassword">Create Password</label>
                                                            {errors.password && (
                                                                <small className="text-danger">
                                                                    {errors.password}
                                                                </small>
                                                            )}
                                                        </div>
                                                        <div className="form-floating mb-3 form-icon user">
                                                            <input
                                                                type="password"
                                                                name="password"
                                                                className="form-control"
                                                                placeholder="Confirm Password"
                                                                value={password}
                                                                onChange={(e) => setPassword(e.target.value)}
                                                            />

                                                            {errors.password && (
                                                                <small className="text-danger">
                                                                    {errors.password}
                                                                </small>
                                                            )}
                                                            <label htmlFor="confirmPassword">Conform Password</label>

                                                        </div>
                                                        <div className="text-center mt-4">
                                                            <button type="submit" className="btn theme-white text-uppercase d-inline-flex">Submit</button>
                                                        </div>
                                                    </form>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

        </>
    )
}

export default page
