"use client";
import { NextPage } from "next";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import styles from "./page.module.css";
import { loginUser } from "@/lib/auth";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
const signInSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
type SigninType = z.infer<typeof signInSchema>;
const Page: NextPage = ({}) => {
  const [passwordType, setPasswordType] = useState("password");
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SigninType>({
    resolver: zodResolver(signInSchema),
  });
  const onSubmit: SubmitHandler<SigninType> = async (data: SigninType) => {
    const result = await loginUser(data.username, data.password);
    if (result.success) {
      alert("Logged in");
      router.push("/books");
    } else {
      alert(`Login failed:, ${result.error}`);
      reset();
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.signinContainer}>
        <h1>Sign In</h1>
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
          <Button disabled={isSubmitting} className={styles.btn} type="submit">
            Sign In
          </Button>
          <div className={styles.footer}>
            <p>Forget password?</p>
            <Link href="/signup">Sign Up</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Page;
