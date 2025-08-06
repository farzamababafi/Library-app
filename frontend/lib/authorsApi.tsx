import axios from "axios";
import axiosInstance from "./api";

export async function fetchAuthors() {
  try {
    const response = await axiosInstance.get("/authors/");
    return { success: true, data: response.data };
  } catch (err: unknown) {
    if (axios.isCancel(err)) {
      return { success: false, cancelled: true, error: err.message };
    } else if (err instanceof Error) {
      return { success: false, error: err.message };
    } else {
      return { success: false, error: "Unknown error occurred" };
    }
  }
}
