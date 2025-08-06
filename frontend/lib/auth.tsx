import axios from "axios";

export async function loginUser(username: string, password: string) {
  try {
    const response = await axios.post("/api/login", { username, password });
    if (response) return { success: true };
    else return { success: false };
  } catch (error) {
    let message = "Something went wrong during login.";

    if (axios.isAxiosError(error)) {
      message = error.response?.data?.error || message;
    }

    return { success: false, error: message };
  }
}
