"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/api";
import { AuthorWithBooks } from "@/lib/types";
import Header from "@/components/header/header";
import styles from "./page.module.css";
import Image from "next/image";
const Page = ({}) => {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<AuthorWithBooks>();
  useEffect(() => {
    axiosClient
      .get(`/authors/${params.id}`)
      .then((data) => setData(data.data))
      .catch((err) => console.log(err));
  }, [params.id]);
  return (
    <div className={styles.container}>
      <Header isSearch={false} title="Author With Details" />
      <div className={styles.imgContainer}>
        <Image
          src={data?.image ?? "/imgFallBack.581a9fe3.png"}
          alt={data?.full_name ?? "author picture"}
          width={130}
          height={130}
          unoptimized // <-- important when using external URLs like localhost
          priority
          className={styles.img}
        />
      </div>
      <h1>{data?.full_name}</h1>
      <div className={styles.bookListContainer}>
        <h1>List of the books</h1>
        <ul>
          {data?.author_books.map((book) => (
            <li key={book.id}>{book.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Page;
