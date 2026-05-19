"use client"

import { useEffect, useState } from "react"

import { supabase } from "@/lib/supabase/supabaseclient"

import { decryptPassword } from "@/lib/crypto/decript"

import { encryptPassword } from "@/lib/crypto/encrypt"

interface PasswordItem {
  id: string
  website: string
  username: string
  encrypted_password: string
}

const ShowPassword = () => {
  const [passwords, setPasswords] =
    useState<PasswordItem[]>([])

  const [showPasswordId, setShowPasswordId] =
    useState<string | null>(null)

  const [editId, setEditId] =
    useState<string | null>(null)

  const [editWebsite, setEditWebsite] =
    useState("")

  const [editUsername, setEditUsername] =
    useState("")

  const [editPassword, setEditPassword] =
    useState("")

  useEffect(() => {
    fetchPasswords()
  }, [])

  // FETCH PASSWORDS
  const fetchPasswords = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    const { data, error } =
      await supabase
        .from("passwords")
        .select("*")
        .eq("user_id", user.id)

    if (error) {
      console.log(error.message)
      return
    }

    setPasswords(data || [])
  }

  // SHOW/HIDE PASSWORD
  const togglePassword = (id: string) => {
    if (showPasswordId === id) {
      setShowPasswordId(null)
    } else {
      setShowPasswordId(id)
    }
  }

  // DELETE PASSWORD
  const deletePassword = async (
    id: string
  ) => {
    const confirmDelete = confirm(
      "Delete this password?"
    )

    if (!confirmDelete) return

    const { error } = await supabase
      .from("passwords")
      .delete()
      .eq("id", id)

    if (error) {
      alert(error.message)
      return
    }

    alert("Password deleted")

    fetchPasswords()
  }

  // OPEN EDIT MODE
  const editPasswordData = (
    item: PasswordItem
  ) => {
    setEditId(item.id)

    setEditWebsite(item.website)

    setEditUsername(item.username)

    setEditPassword(
      decryptPassword(
        item.encrypted_password
      )
    )
  }

  // UPDATE PASSWORD
  const updatePassword = async () => {
    if (!editId) return

    const encrypted =
      encryptPassword(editPassword)

    const { error } = await supabase
      .from("passwords")
      .update({
        website: editWebsite,
        username: editUsername,
        encrypted_password:
          encrypted,
      })
      .eq("id", editId)

    if (error) {
      alert(error.message)
      return
    }

    alert("Password updated")

    setEditId(null)

    setEditWebsite("")
    setEditUsername("")
    setEditPassword("")

    fetchPasswords()
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
  <div className="mb-8">
    <h1 className="text-4xl font-bold text-gray-800">
      Saved Passwords
    </h1>

    <p className="text-gray-500 mt-2">
      Manage your saved credentials securely
    </p>
  </div>

  <div className="grid gap-6">
    {passwords.map((item) => (
      <div
        key={item.id}
        className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 hover:shadow-lg transition duration-300"
      >
        {/* EDIT MODE */}
        {editId === item.id ? (
          <div className="space-y-4">
            <input
              type="text"
              value={editWebsite}
              placeholder="Website"
              onChange={(e) =>
                setEditWebsite(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="text"
              value={editUsername}
              placeholder="Username"
              onChange={(e) =>
                setEditUsername(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="text"
              value={editPassword}
              placeholder="Password"
              onChange={(e) =>
                setEditPassword(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

            <div className="flex gap-3">
              <button
                onClick={
                  updatePassword
                }
                className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90 transition"
              >
                Save
              </button>

              <button
                onClick={() =>
                  setEditId(null)
                }
                className="bg-gray-200 text-gray-700 px-5 py-2 rounded-xl hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* WEBSITE */}
            <div className="mb-4">
              <h3 className="text-2xl font-semibold text-gray-800">
                {item.website}
              </h3>

              <p className="text-gray-500 mt-1">
                Username:{" "}
                <span className="font-medium text-gray-700">
                  {item.username}
                </span>
              </p>
            </div>

            {/* PASSWORD */}
            <div className="bg-gray-100 rounded-xl px-4 py-3 flex items-center justify-between mb-5">
              <p className="font-mono text-gray-800">
                {showPasswordId ===
                item.id
                  ? decryptPassword(
                      item.encrypted_password
                    )
                  : "************"}
              </p>

              <button
                onClick={() =>
                  togglePassword(
                    item.id
                  )
                }
                className="text-sm bg-black text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
              >
                {showPasswordId ===
                item.id
                  ? "Hide"
                  : "Show"}
              </button>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-3">
              {/* EDIT */}
              <button
                onClick={() =>
                  editPasswordData(
                    item
                  )
                }
                className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition"
              >
                Edit
              </button>

              {/* DELETE */}
              <button
                onClick={() =>
                  deletePassword(
                    item.id
                  )
                }
                className="bg-red-600 text-white px-5 py-2 rounded-xl hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    ))}
  </div>
</div>
  )
}

export default ShowPassword