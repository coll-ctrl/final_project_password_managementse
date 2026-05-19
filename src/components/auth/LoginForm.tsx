"use client"

import { useForm } from "react-hook-form"
import { loginUser } from "@/services/auth.service"
import { useRouter } from "next/navigation"

const LoginForm = () => {
  const router = useRouter()

  const {
    register,
    handleSubmit,
  } = useForm()

  const onSubmit = async (data: any) => {
  const result = await loginUser(
    data.email,
    data.password
  )

  if (!result.success) {
    alert(result.message)
    return
  }

  // CHECK SESSION
  if (!result.data?.session) {
    alert("Session not found")
    return
  }

  // GET TOKEN
  const token =
    result.data.session.access_token

  // SET TOKEN COOKIE
  document.cookie = `token=${token}; path=/`

  // SET ROLE COOKIE
  document.cookie = `role=user; path=/`

  alert("Login Successful")

  router.push("/dashboard")
}

  return (
    <form
  onSubmit={handleSubmit(onSubmit)}
  className="max-w-md mx-auto bg-white shadow-2xl rounded-2xl p-8 space-y-6 border border-gray-100"
>
  {/* HEADER */}
  <div className="text-center">
    <h1 className="text-3xl font-bold text-gray-800">
      Welcome Back
    </h1>

    <p className="text-gray-500 mt-2">
      Login to your password manager
    </p>
  </div>

  {/* EMAIL */}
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

  {/* PASSWORD */}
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

  {/* LOGIN BUTTON */}
  <button
    type="submit"
    className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition duration-300"
  >
    Login
  </button>

  {/* FOOTER */}
  <p className="text-center text-sm text-gray-500">
    Securely access your saved passwords
  </p>
</form>
  )
}

export default LoginForm