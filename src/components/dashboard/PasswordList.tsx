"use client"

import { useEffect, useState } from "react"
import { getPasswords } from "@/services/password.service"
import PasswordCard from "./PasswordCard"

const PasswordList = () => {
  const [passwords, setPasswords] =
    useState<any[]>([])

  useEffect(() => {
    fetchPasswords()
  }, [])

  const fetchPasswords = async () => {
    const { data } = await getPasswords()

    if (data) {
      setPasswords(data)
    }
  }
  return (
    <div>
      {passwords.map((item) => (
        <PasswordCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  )
}

export default PasswordList