import { supabase } from "@/lib/supabase/supabaseclient"
import { encryptPassword } from "@/lib/crypto/encrypt"

export const addPassword = async (
  website: string,
  username: string,
  password: string,
  userId: string
) => {
  const encrypted = encryptPassword(password)

  return await supabase
    .from("passwords")
    .insert({
      website,
      username,
      encrypted_password: encrypted,
      user_id: userId,
    })
}
export const getPasswords = async () => {
  return await supabase
    .from("passwords")
    .select("*")
}

export const deletePassword = async (
  id: string
) => {
  return await supabase
    .from("passwords")
    .delete()
    .eq("id", id)
}