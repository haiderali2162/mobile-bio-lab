import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
    const [userDetails, setUserDetails] = useState({ email: "", password: "" });
    const [errMsg, setErrMsg] = useState(""); // 👈 state for error message

    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrMsg(""); // reset error message before request

        try {
            const response = await axios.post(
                "http://localhost:3000/auth/login",
                userDetails
            );

            const userRole = response.data.user.role;
            const navTo = userRole === 1 ? "/admindashboard" : "/dashboard";

            localStorage.setItem(
                "dashboard-type",
                userRole === 1 ? "admin" : "user"
            );

            if (response.status === 201 || response.status === 200) {
                localStorage.setItem("token", response.data.token);
                navigate(navTo);
            }
        } catch (err: unknown) {
            if (axios.isAxiosError<{ message: string }>(err) && err.response) {
                // ✅ save error message from backend
                setErrMsg(err.response.data.message);
            } else {
                setErrMsg("Something went wrong. Please try again.");
            }
        }
    };

    return (
        <section className="bg-gray-50 dark:bg-gray-900">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                <a
                    href="#"
                    className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white"
                >
                    <span className="text-3xl text-white">Mobile Bio Lab Login</span>
                </a>
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-white">
                            Sign in to your account
                        </h1>

                        {/* 👇 show error message if exists */}
                        {errMsg && (
                            <p className="text-red-500 text-sm font-medium">{errMsg}</p>
                        )}

                        <form
                            className="space-y-4 md:space-y-6"
                            action="#"
                            onSubmit={handleSubmit}
                        >
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Your email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg 
                             focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                             dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                             dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder="name@company.com"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="password"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Password
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="••••••••"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg 
                             focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                             dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 
                             dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full text-white bg-primary-600 hover:bg-primary-700 
                           focus:ring-4 focus:outline-none focus:ring-primary-300 
                           font-medium rounded-lg text-sm px-5 py-2.5 text-center 
                           dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 bg-fill"
                            >
                                <span className="text-heading">Sign in</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LoginForm;
