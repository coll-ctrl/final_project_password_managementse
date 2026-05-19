import CryptoJS from "crypto-js"

const SECRET_KEY = process.env.NEXT_PUBLIC_SECRET_KEY!

export const decryptPassword = (
  encrypted: string
) => {
  const bytes = CryptoJS.AES.decrypt(
    encrypted,
    SECRET_KEY
  )

  return bytes.toString(CryptoJS.enc.Utf8)
}