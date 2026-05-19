import CryptoJS from "crypto-js"

const SECRET_KEY = process.env.NEXT_PUBLIC_SECRET_KEY!

export const encryptPassword = (password: string) => {
  return CryptoJS.AES.encrypt(
    password,
    SECRET_KEY
  ).toString()
}