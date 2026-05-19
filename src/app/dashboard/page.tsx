"use client"

import { useRouter } from "next/navigation"

import { logoutUser } from "@/services/auth.service"

import PasswordForm from "@/components/dashboard/PasswordForm"

import ShowPassword from "@/components/dashboard/ShowPassword"

const DashboardPage = () => {
  const router = useRouter()

  const handleLogout = async () => {
    await logoutUser()

    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* HEADER */}
      <div className="flex items-center justify-between px-8 py-5 bg-white shadow-md">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Password Manager
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Securely manage your passwords
          </p>
        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-5 py-3 rounded-xl hover:bg-red-700 transition duration-300 font-medium"
        >
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        <PasswordForm userId={""} />

        <ShowPassword />
      </div>
    </div>
  )
}

export default DashboardPage