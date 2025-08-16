import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { addUser } from "../../features/AuthReducer";
// import { loginUser } from "../redux/authSlice"; // Example action

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { username, isLoggedIn } = useSelector((state) => state.auth);
  let registerdUser = JSON.parse(localStorage.getItem("auth")) || null;
  console.log("username-->", username, isLoggedIn);

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/main");
    }
  }, [isLoggedIn]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data) => {
    console.log(data);
    if (
      data.email === registerdUser?.email &&
      data.password === registerdUser?.password
    ) {
      dispatch(addUser(registerdUser));
      navigate("/main");
    } else {
      alert("user not found please register!!");
    }
    reset();
    // dispatch(loginUser(data)); // Call your Redux action here
  };

  if (isLoggedIn) {
    return (
      <div className='flex items-center justify-center min-h-screen bg-gray-100'>
        <div className='bg-white p-8 rounded-xl shadow-lg text-center'>
          <h1 className='text-2xl font-bold text-gray-800'>
            Welcome back, {username} 👋
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h1 className='text-2xl font-bold text-center text-gray-800 mb-6'>
          Login to Your Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          {/* email */}
          <div>
            <label className='block text-gray-700 font-medium'>email</label>
            <input
              type='text'
              placeholder='Enter email'
              {...register("email", { required: "email is required" })}
              className='w-full mt-2 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            {errors.email && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className='block text-gray-700 font-medium'>Password</label>
            <div className='relative'>
              <input
                type={showPassword ? "text" : "password"}
                placeholder='Enter password'
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className='w-full mt-2 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800'
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            {errors.password && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type='submit'
            className='w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500'
          >
            Login
          </button>
        </form>

        <p className='text-center text-sm text-gray-600 mt-4'>
          Don’t have an account?{" "}
          <span
            onClick={() => {
              navigate("/register");
            }}
            className='text-blue-600 hover:underline'
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
