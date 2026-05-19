"use client"

import { useForm } from "react-hook-form"
import { registerUser } from "@/services/auth.service"
import { supabase } from "@/lib/supabase/supabaseclient"
import { useRouter } from "next/navigation"

const RegisterForm = () => {
  const router = useRouter()

  const {
    register,
    handleSubmit,
  } = useForm()

  const onSubmit = async (data: any) => {
  const result = await registerUser(
    data.full_name,
    data.phone,
    data.email,
    data.password
  )

  alert(result.message)

  if (result.success) {
    router.push("/login")
  }
}

  return (
    <form
  onSubmit={handleSubmit(onSubmit)}
  className="max-w-md mx-auto bg-white shadow-2xl rounded-2xl p-8 space-y-6 border border-gray-100"
>
  
  <div className="text-center">
    <h1 className="text-3xl font-bold text-gray-800">
      Create Account
    </h1>

    <p className="text-gray-500 mt-2">
      Register to securely manage your passwords
    </p>
  </div>

  
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Full Name
    </label>

    <input
      type="text"
      placeholder="Enter full name"
      {...register("full_name")}
      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition duration-300"
    />
  </div>
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Phone Number
    </label>

    <input
      type="text"
      placeholder="Enter phone number"
      {...register("phone")}
      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition duration-300"
    />
  </div>

  
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Email
    </label>

    <input
      type="email"
      placeholder="Enter your email"
      {...register("email")}
      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition duration-300"
    />
  </div>

 
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Password
    </label>

    <input
      type="password"
      placeholder="Enter your password"
      {...register("password")}
      className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition duration-300"
    />
  </div>

  
  <button
    type="submit"
    className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition duration-300"
  >
    Register
  </button>

  
  <p className="text-center text-sm text-gray-500">
    Your credentials are encrypted and secure
  </p>
</form>
  )
}

export default RegisterForm