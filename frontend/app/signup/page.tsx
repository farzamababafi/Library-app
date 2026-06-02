"use client";
import { NextPage } from "next";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import styles from "./page.module.css";
import { Eye, EyeOff } from "lucide-react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
const URL = "http://localhost:8000/api/register/";
const signUpSchema = z
  .object({
    username: z.string().trim().nonempty("Username is required"),
    password: z
      .string()
      .trim()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d).+$/,
        "Must include at least one letter and one number",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password must be match",
    path: ["confirmPassword"],
  });
type SignupType = z.infer<typeof signUpSchema>;

const Page: NextPage = ({}) => {
  const router = useRouter();
  const [passwordType, setPasswordType] = useState("password");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignupType>({
    resolver: zodResolver(signUpSchema),
  });
  const onSubmit: SubmitHandler<SignupType> = async (data) => {
    await axios
      .post(URL, {
        username: data.username,
        password: data.password,
      })
      .then((data) => {
        if (data.status === 201) {
          alert("User is created");
          router.push("/signin");
        }
      })
      .catch((err) => {
        const responseData = err.response?.data;
        if (
          responseData &&
          Object.keys(responseData)[0] &&
          Object.values(responseData)[0]
        ) {
          const errorField = Object.keys(responseData)[0];
          const errorMessage = Object.values(responseData)[0]; // usually an array
          alert(`Error field: ${errorField} Message: ${errorMessage}`);
          reset();
        } else {
          alert(err.message || "Unknown error occurred");
          reset();
        }
      });
  };
  return (
    <div className={styles.container}>
      <div className={styles.signinContainer}>
        <h1>Sign Up</h1>
        <form className={styles.signinForm} onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.inputContainer}>
            <label htmlFor="username">Username</label>
            <Input
              id="username"
              placeholder="username"
              {...register("username")}
            />
            {errors.username && (
              <span style={{ color: "red" }}>{errors.username.message}</span>
            )}
          </div>
          <div className={styles.inputContainer}>
            <label htmlFor="password">Password</label>
            <div style={{ position: "relative", width: "100%" }}>
              <Input
                type={passwordType}
                id="password"
                placeholder="password"
                {...register("password", { required: true })}
              />
              <Button
                onClick={() =>
                  setPasswordType((prev) =>
                    prev === "password" ? "text" : "password",
                  )
                }
                type="button"
                className={styles.iconbtn}
                size="icon"
                variant="ghost"
              >
                {passwordType === "password" ? <Eye /> : <EyeOff />}
              </Button>
            </div>
            {errors.password && (
              <span style={{ color: "red" }}>{errors.password.message}</span>
            )}
          </div>
          <div className={styles.inputContainer}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <Input
              type="password"
              id="confirmPassword"
              placeholder="Confirm Password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <span style={{ color: "red" }}>
                {errors.confirmPassword?.message}
              </span>
            )}
          </div>
          <Button disabled={isSubmitting} className={styles.btn} type="submit">
            Sign Up
          </Button>
          <div className={styles.footer}>
            <p>Already have an account?</p>
            <Link href="/signin">Sign In</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Page;
