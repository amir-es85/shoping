
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const schema = yup
  .object({
    username: yup.string().min(3).required(),
    email: yup.string().email().required(),
    password: yup.string().min(6).required(),
  })
  .required();

export default function Signup() {
  const { register, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });
  const navigate = useNavigate();

  const signupMutation = useMutation({
    mutationFn: async (formData) => {
      return await axios.post(
        "https://strapi-store-server.onrender.com/api/auth/local/register",
        {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }
      );
    },
    onSuccess: (data) => {
      console.log("ثبت‌نام موفق:", data);
      navigate("/");
    },
    onError: (error) => {
      console.error("خطا در ثبت‌نام:", error.response?.data || error);
    },
  });

  const onSubmit = (data) => {
    signupMutation.mutate(data);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm"
      >
        <div className="flex flex-col items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Sign in</h2>
          <img src="/Group 2015.png" alt="" className="w-28" />
        </div>

        <input
          type="text"
          placeholder="User Name"
          {...register("username")}
          className="w-full mb-3 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <input
          type="email"
          placeholder="Email"
          {...register("email")}
          className="w-full mb-3 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <div className="relative mb-3">
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <span className="absolute right-2 top-2 text-xs text-gray-500 cursor-pointer">
            Forgot Password?
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
        >
          SIGN IN →
        </button>

        <p className="text-sm text-gray-600 mt-3 text-center">
          Already have an account?{" "}
          <Link to="/" className="text-orange-500 font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
