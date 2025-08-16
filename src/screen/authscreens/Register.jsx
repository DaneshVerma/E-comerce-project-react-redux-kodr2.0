import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../../features/AuthReducer";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    // You can send data to API here
    localStorage.setItem("auth", JSON.stringify(data));
    reset();
  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h1 className='text-2xl font-bold text-center text-gray-800 mb-6'>
          Create an Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          {/* Username */}
          <div>
            <label className='block text-gray-700 font-medium'>Username</label>
            <input
              type='text'
              placeholder='Enter username'
              {...register("username", { required: "Username is required" })}
              className='w-full mt-2 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            {errors.username && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className='block text-gray-700 font-medium'>Email</label>
            <input
              type='email'
              placeholder='Enter email'
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message: "Enter a valid email",
                },
              })}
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
            <input
              type='password'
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
            Register
          </button>
        </form>

        <p className='text-center text-sm text-gray-600 mt-4'>
          Already have an account?{" "}
          <span
            onClick={() => {
              navigate("/");
            }}
            className='text-blue-600 hover:underline'
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
