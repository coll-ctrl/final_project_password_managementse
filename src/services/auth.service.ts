import { supabase } from "@/lib/supabase/supabaseclient"

export const registerUser = async (
  full_name: string,
  phone: string,
  email: string,
  password: string
) => {
  try {
    const { data, error } =
      await supabase.auth.signUp({
        email,
        password,
      })

    if (error) {
      return {
        success: false,
        message: error.message,
      }
    }

    // SAVE PROFILE
    await supabase
      .from("profiles")
      .insert({
        id: data.user?.id,
        full_name,
        phone,
        email,
      })

    return {
      success: true,
      message: "Registration successful",
    }
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}

export const loginUser = async (
  email: string,
  password: string
) => {
  try {
    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (error) {
      return {
        success: false,
        message: error.message,
      }
    }

    return {
      success: true,
      message: "Login successful",
      data,
    }
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}

export const logoutUser = async () => {
  await supabase.auth.signOut()

  document.cookie =
    "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"

  document.cookie =
    "role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
}