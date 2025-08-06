import Link from "next/link";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
//import { fetchAuthors } from "@/lib/authorsApi";
export default async function Home() {
  const accessToken = await cookies().then(
    (cookies) => cookies.get("accessToken")?.value
  );

  if (accessToken) {
    redirect("/books");
  }
  //const handleFetchingAuthors = async () => {
  //  const result = await fetchAuthors();

  // if (result.success) {
  //    console.log("Authors:", result.data);
  //  } else {
  //     console.error("Error:", result.error);
  //   }
  //  };
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>LOGO</h1>
        <div>
          <Button className={styles.btn} size="lg" variant="default">
            <Link href="/signin">Sing In</Link>
          </Button>
          <Button className={styles.btn} size="lg" variant="default">
            <Link href="/signup">Sing Up</Link>
          </Button>
        </div>
      </header>
      <div className={styles.bodyContainer}>
        <h1>Welcome To My App</h1>
        <p>
          This is a library app developed by Farzam Ababafi. Backend is
          developed using Django Rest Framework and the front end is developed
          using Next js
        </p>
      </div>
    </div>
  );
}
