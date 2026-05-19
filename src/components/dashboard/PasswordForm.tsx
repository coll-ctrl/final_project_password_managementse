"use client"

import { useForm } from "react-hook-form"
import { addPassword } from "@/services/password.service"

const PasswordForm = ({
  userId,
}: {
  userId: string
}) => {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm()

  const onSubmit = async (data: any) => {
    await addPassword(
      data.website,
      data.username,
      data.password,
      userId
    )

     reset()
  }

  return (
    <form
  onSubmit={handleSubmit(onSubmit)}
  className="max-w-md mx-auto bg-white shadow-xl rounded-2xl p-8 space-y-5 border border-gray-100"
>
  <div>
    <h2 className="text-3xl font-bold text-center text-gray-800">
      Save Password
    </h2>

    <p className="text-sm text-gray-500 text-center mt-2">
      Securely store your credentials
    </p>
  </div>

  {/* WEBSITE */}
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Website
    </label>

    <input
      type="text"
      placeholder="Enter website"
      {...register("website")}
      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
    />
  </div>

  {/* USERNAME */}
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Username
    </label>

    <input
      type="text"
      placeholder="Enter username"
      {...register("username")}
      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
    />
  </div>

  {/* PASSWORD */}
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-700">
      Password
    </label>

    <input
      type="password"
      placeholder="Enter password"
      {...register("password")}
      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
    />
  </div>

  {/* BUTTON */}
  <button
    type="submit"
    className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition duration-300"
  >
    Save Password
  </button>
</form>
  )
}

export default PasswordForm