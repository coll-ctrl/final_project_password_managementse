"use client"

import { copyToClipboard } from "@/utils/copyToClipboard"
import { maskPassword } from "@/utils/maskPassword"

const PasswordCard = ({ item }: any) => {
  return (
    <div>
      <h3>{item.website}</h3>

      <p>{item.username}</p>

      <p>
        {maskPassword(item.encrypted_password)}
      </p>

      <button
        onClick={() =>
          copyToClipboard(
            item.encrypted_password
          )
        }
      >
        Copy
      </button>
    </div>
  )
}

export default PasswordCard