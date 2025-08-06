import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get("refreshToken")?.value;

  if (!refreshToken) {
    // No refresh token, redirect to sign in
    const response = NextResponse.redirect(new URL("/signin", req.url));
    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");
    return response;
  }

  try {
    const backendRes = await axios.post(
      "http://backend:8000/api/token/refresh/",
      { refresh: refreshToken }
    );
    const tokens = backendRes.data; // { access: "...", refresh: "..." }

    const response = NextResponse.json({ accessToken: tokens.access });
    response.cookies.set("accessToken", tokens.access, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60, // 1 hour in seconds
    });

    return response;
  } catch (error) {
    console.log(error);
    const response = NextResponse.redirect(new URL("/signin", req.url));
    response.cookies.delete("accessToken");
    response.cookies.delete("refreshToken");
    return response;
  }
}
