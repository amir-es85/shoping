
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const schema = yup
  .object({
    identifier: yup.string().email().required(),
    password: yup.string().min(6).required(),
  })
  .required();

export default function Login() {
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });

  const loginMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await axios.post(
        "https://strapi-store-server.onrender.com/api/auth/local",
        formData
      );
      return res.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("jwt", data.jwt);
      navigate("/Products");
    },
    onError: () => {
      console.error("ایمیل یا رمز اشتباه است");
    },
  });

  const onSubmit = (data) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-sm"
      >
        <div className="flex flex-col items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Login</h2>
          <img src="/Group 2015.png" alt="" className="w-28" />
        </div>

        <input
          type="email"
          placeholder="Email"
          {...register("identifier")}
          className="w-full mb-3 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <div className="relative mb-3">
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          
        </div>

        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
        >
          SIGN IN →
        </button>

        <p className="text-sm text-gray-600 mt-3 text-center">
          I don’t have an account?{" "}
          <Link to="/signin" className="text-orange-500 font-medium">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
