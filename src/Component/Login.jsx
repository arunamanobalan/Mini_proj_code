
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login,registerUser } from "../features/authSlice";


function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  // for forgot password
  const [showForgot, setShowForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const users = useSelector((state) => state.auth.users);
  useEffect(() => {
    console.log("userInfo updated:", users);
  }, [users]);
  //LOGIN FORM
  const loginFormik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.username) errors.username = "Required";
      if (!values.password) {
        errors.password = "Required";
      } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/.test(values.password)
      ) {
        errors.password =
          "Password must be 8+ chars, include uppercase, lowercase & symbol";
      }
      return errors;
    },
    onSubmit: (values, { resetForm }) => {
      const data = users.find(
        (a) =>
          a.username?.toLowerCase() === values.username?.toLowerCase() &&
          a.password === values.password
      );
    
      if (!data) {
        alert("User not found, please sign up!");
        resetForm();
      } else {
        alert("Login successful!");
    
        const loginTime = new Date().toLocaleString();
    
        // store in localStorage (optional backup)
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("loginTime", loginTime);
    
        dispatch(
          login({
            user: data,
            loginTime,
          })
        );
    
        resetForm();
        navigate("/app");
      }
    }
  });

  const signupFormik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate: (values) => {
      const errors = {};
  
      if (!values.username) {
        errors.username = "Required";
      }
  
      if (!values.email) {
        errors.email = "Required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
      ) {
        errors.email = "Invalid email address";
      }
  
      if (!values.password) {
        errors.password = "Required";
      } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/.test(values.password)
      ) {
        errors.password =
          "Password must be 8+ chars, include uppercase, lowercase & symbol";
      }
  
      if (!values.confirmPassword) {
        errors.confirmPassword = "Required";
      } else if (values.password !== values.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }
  
      return errors;
    },
    onSubmit: (values, { resetForm }) => {
      dispatch(registerUser(values));
      alert("You have registered successfully, please try to login");
      resetForm();
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-400">

    <div className="w-[900px] h-[550px] bg-white rounded-3xl shadow-2xl relative overflow-hidden flex">

      {/* GREEN SLIDING PANEL */}
      <div
        className={`absolute top-0 h-full w-1/2 bg-green-700 text-white flex flex-col justify-center items-center transition-transform duration-700 ease-in-out
        ${isLogin ? "translate-x-0" : "translate-x-full"}`}
      >
        <h1 className="text-3xl font-bold mb-3">
          {isLogin ? "Hello Friend!" : "Welcome Back!"  }
        </h1>

        <p className="text-sm mb-6 text-center px-6">
          {isLogin
            ?"Enter your details to create account"
            : "Login with your credentials"}
        </p>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="border px-6 py-2 rounded-full hover:bg-white hover:text-green-700 transition"
        >
          {isLogin ? "SIGN UP" : "LOGIN"}
        </button>
      </div>

      {/* FORMS */}

    <div className="w-full flex">

    {/* SIGNUP FORM */}
    <div className ='w-1/2 flex flex-col justify-center px-12 transition-all duration-700' >
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
        Sign Up
      </h2>

      <form onSubmit={signupFormik.handleSubmit} className="space-y-4">
        <div>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={signupFormik.values.username}
          onChange={signupFormik.handleChange}
          className="w-full px-4 py-2 rounded-full bg-gray-100"
        />


        {signupFormik.touched.username && signupFormik.errors.username && (
                <p className="text-red-500 text-sm mt-1 ml-3">
                  {signupFormik.errors.username}
                </p>
              )}
        </div>

        <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={signupFormik.values.email}
          onChange={signupFormik.handleChange}
          className="w-full px-4 py-2 rounded-full bg-gray-100"
        />
        {signupFormik.touched.email && signupFormik.errors.email && (
                <p className="text-red-500 text-sm mt-1 ml-3">
                  {signupFormik.errors.email}
                </p>
              )}

        </div>        
  
        <div className="w-full">
        <div className="w-full rounded-full flex items-center px-4 py-2 bg-gray-100">
          
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={signupFormik.values.password}
            onChange={signupFormik.handleChange}
            onBlur={signupFormik.handleBlur}
            className="flex-1 bg-transparent outline-none"
            placeholder="Password"
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            className="cursor-pointer text-sm text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>
        {signupFormik.touched.password && signupFormik.errors.password && (
          <p className="text-red-500 text-sm mt-1 ml-3">
            {signupFormik.errors.password}
          </p>
        )}

        </div>
        <div>
        <input
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          value={signupFormik.values.confirmPassword}
          onChange={signupFormik.handleChange}
          className="w-full px-4 py-2 rounded-full bg-gray-100"
        />  
        {signupFormik.touched.confirmPassword && signupFormik.errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1 ml-3">
                  {signupFormik.errors.confirmPassword}
                </p>
              )}
        </div>

        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-full">
          SIGN UP
        </button>
      </form>
    </div>

    {/* LOGIN FORM */}
      <div className='w-1/2 flex flex-col justify-center px-12 transition-all duration-700'>
      <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
        Login
      </h2>

      <form onSubmit={loginFormik.handleSubmit} className="space-y-4">
      <div>
      <input
          type="text"
          name="username"
          placeholder="Username"
          value={loginFormik.values.username}
          onChange={loginFormik.handleChange}
          className="w-full px-4 py-2 rounded-full bg-gray-100"
        />

      {loginFormik.touched.username && loginFormik.errors.username && (
                <p className="text-red-500 text-sm mt-1 ml-3">
                  {loginFormik.errors.username}
                </p>
              )}
      </div>
        
      <div className="w-full">
      <div className="w-full rounded-full flex items-center px-4 py-2 bg-gray-100">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          className="flex-1 bg-transparent outline-none"
          placeholder="Password"
          value={loginFormik.values.password}
          onChange={loginFormik.handleChange}
          onBlur={loginFormik.handleBlur}
        />
        <span
          onClick={() => setShowPassword(!showPassword)}
          className="cursor-pointer text-sm text-gray-500"
        >
          {showPassword ? "Hide" : "Show"}
        </span>
      </div>
        {loginFormik.touched.password && loginFormik.errors.password && (
        <p className="text-red-500 text-sm mt-1 ml-3">
          {loginFormik.errors.password}
        </p>
        )}
    </div>
      <p className="text-xs text-gray-400 text-right cursor-pointer" onClick={() => {
          setShowForgot(true);
          setForgotStep(1);}}>
                  Forgot your password?
          </p>       
      
        <button type="submit"  className="w-full bg-green-600 text-white py-2 rounded-full">
          LOG IN
        </button>
      </form>
    </div>

  
    </div>

    </div>

    {showForgot && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
    <div className="bg-white w-80 p-6 rounded-lg">

      {/* STEP 1 - EMAIL */}
      {forgotStep === 1 && (
        <>
          <h2 className="text-lg font-bold mb-3">Reset Password</h2>

          <input
            type="email"
            placeholder="Enter email"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <button
            className="w-full bg-green-600 text-white mt-3 py-2 rounded"
            onClick={() => {
              const userExists = users.find(
                (u) => u.email === forgotEmail
              );

              if (!userExists) {
                alert("Email not found");
                return;
              }

              const code = Math.floor(100000 + Math.random() * 900000);
              setGeneratedOtp(code);

              alert("OTP sent: " + code); // backend replace later
              setForgotStep(2);
            }}
          >
            Send OTP
          </button>
        </>
      )}

      {/* STEP 2 - OTP */}
      {forgotStep === 2 && (
        <>
          <h2 className="text-lg font-bold mb-3">Enter OTP</h2>

          <input
            type="text"
            placeholder="6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <button
            className="w-full bg-blue-600 text-white mt-3 py-2 rounded"
            onClick={() => {
              if (otp === String(generatedOtp)) {
                setForgotStep(3);
              } else {
                alert("Invalid OTP");
              }
            }}
          >
            Verify OTP
          </button>
        </>
      )}

      {/* STEP 3 - NEW PASSWORD */}
      {forgotStep === 3 && (
        <>
          <h2 className="text-lg font-bold mb-3">New Password</h2>

          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <button
            className="w-full bg-purple-600 text-white mt-3 py-2 rounded"
            onClick={() => {
              const updatedUsers = users.map((u) =>
                u.email === forgotEmail
                  ? { ...u, password: newPassword }
                  : u
              );

              // update redux
              updatedUsers.forEach((u) => dispatch(registerUser(u)));

              alert("Password updated successfully!");

              setShowForgot(false);
              setForgotStep(1);
              setOtp("");
              setForgotEmail("");
              setNewPassword("");
            }}
          >
            Update Password
          </button>
        </>
      )}

      {/* CLOSE */}
      <button
        className="mt-4 text-red-500 w-full"
        onClick={() => setShowForgot(false)}
      >
        Close
      </button>
        </div>
      </div>
    )}
        </div>
      );
    }

export default Login;