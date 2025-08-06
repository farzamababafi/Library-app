import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();
    // Call Django token API using axios
    const djangoResponse = await axios.post("http://backend:8000/api/token/", {
      username,
      password,
    });
    const data = djangoResponse.data;
    const { access, refresh } = data;

    const isProduction = process.env.NODE_ENV === "production";

    // Prepare response and set HTTP-only cookies
    const response = NextResponse.json({ success: true });

    response.cookies.set("accessToken", access, {
      httpOnly: true,
      secure: isProduction,
      maxAge: 60 * 60, // 1 hour in seconds
      path: "/",
      sameSite: "strict",
    });

    response.cookies.set("refreshToken", refresh, {
      httpOnly: true,
      secure: isProduction,
      maxAge: 60 * 60 * 24 * 1, // 7 days in seconds
      path: "/",
      sameSite: "strict",
    });
    return response;
  } catch (error) {
    // Check if error response from Django is available
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        {
          success: false,
          error: error.response.data.detail || "Invalid username or password",
        },
        { status: error.response.status }
      );
    }

    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
