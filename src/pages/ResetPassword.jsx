import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getAuth,
  signInWithEmailAndPassword,
  RecaptchaVerifier,
} from "firebase/auth";
import { auth } from "../firebase";
import AuthImage from "../images/auth-image.jpg";
import AuthDecoration from "../images/auth-decoration.png";
import AuthDetails from "./AuthDetails";
import { useUserAuth } from "../context/UserAuthContext";
import Doctors from "../images/related-product-01.jpg";
function ResetPassword() {
  const [email, setEmail] = useState("");
  const { resetPass } = useUserAuth();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await resetPass(email);
      // navigate("/ssignin");
      setMessage("Check Your Inbox");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <main className="bg-gray-900">
      <div className="relative md:flex">
        {/* Content */}
        <div className="md:w-1/2">
          <div className="min-h-screen h-full flex flex-col after:flex-1">
            {/* Header */}
            <div className="flex-1">
              <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                {/* Logo */}

                <Link className="block" to="/">
                  <svg width="32" height="32" viewBox="0 0 32 32">
                    <defs>
                      <linearGradient
                        x1="28.538%"
                        y1="20.229%"
                        x2="100%"
                        y2="108.156%"
                        id="logo-a"
                      >
                        <stop stopColor="#A5B4FC" stopOpacity="0" offset="0%" />
                        <stop stopColor="#A5B4FC" offset="100%" />
                      </linearGradient>
                      <linearGradient
                        x1="88.638%"
                        y1="29.267%"
                        x2="22.42%"
                        y2="100%"
                        id="logo-b"
                      >
                        <stop stopColor="#38BDF8" stopOpacity="0" offset="0%" />
                        <stop stopColor="#38BDF8" offset="100%" />
                      </linearGradient>
                    </defs>
                    <rect fill="#6366F1" width="32" height="32" rx="16" />
                    <path
                      d="M18.277.16C26.035 1.267 32 7.938 32 16c0 8.837-7.163 16-16 16a15.937 15.937 0 01-10.426-3.863L18.277.161z"
                      fill="#4F46E5"
                    />
                    <path
                      d="M7.404 2.503l18.339 26.19A15.93 15.93 0 0116 32C7.163 32 0 24.837 0 16 0 10.327 2.952 5.344 7.404 2.503z"
                      fill="url(#logo-a)"
                    />
                    <path
                      d="M2.223 24.14L29.777 7.86A15.926 15.926 0 0132 16c0 8.837-7.163 16-16 16-5.864 0-10.991-3.154-13.777-7.86z"
                      fill="url(#logo-b)"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="max-w-sm mx-auto px-4 py-8">
              <h1 className="text-3xl text-white font-bold mb-6">
                Reset your Password
              </h1>
              <p className="text-gray-400">Enter your email address. If an account exists, you’ll receive an email with a password reset link soon.</p>
              {error && (
                <div
                  className="max-w-sm mx-auto bg-red-100 text-red-600 px-3 py-2 rounded relative mb-8"
                  role="alert"
                >
                  <strong className="font-semibold">Holy smokes!</strong>
                  <span className="block sm:inline">{error}</span>
                  <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
                </div>
              )}
              {message && (
                <div
                  className="max-w-sm mx-auto bg-green-100 text-green-600 px-3 py-2 rounded relative mb-8"
                  role="alert"
                >
                  <strong className="font-semibold">
                    Find the link on your email
                  </strong>
                  <span className="block sm:inline">{error}</span>
                  <span className="absolute top-0 bottom-0 right-0 px-4 py-3"></span>
                </div>
              )}
              {/* Form */}
              <form onSubmit={handleReset}>
                <div className="space-y-4 mt-8">
                  <div>
                    <label
                      className="block text-sm font-medium mb-1 text-white"
                      htmlFor="email"
                    >
                      Email<span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email"
                      className="form-input w-full"
                      type="email"
                      placeholder="Email address for reset"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="max-w-xs mx-auto sm:max-w-none sm:flex sm:justify-center mt-6">
                  <button className="btn bg-indigo-500 hover:bg-indigo-600 text-white  mr-8 ">
                    Send Reset Link
                  </button>

                  <Link className="block" to="/signin">
                    <button
                      href="/signin"
                      className="btn bg-gray-100 ring-1 ring-gray-400 hover:bg-gray-300 text-gray-900 whitespace-nowrap"
                    >
                      &nbsp;Move to Login&nbsp;
                    </button>
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Image */}
        <div
          className="hidden md:block absolute top-0 bottom-0 right-0 md:w-1/2"
          aria-hidden="true"
        >
          <img
            className="object-cover object-center w-full h-full"
            src={Doctors}
            width="760"
            height="1024"
            alt="Authentication"
          />
          {/* <img
            className="absolute top-1/4 left-0 -translate-x-1/2 ml-8 hidden lg:block"
            src={AuthDecoration}
            width="218"
            height="224"
            alt="Authentication decoration"
          /> */}
        </div>
      </div>
    </main>
  );
}

export default ResetPassword;
