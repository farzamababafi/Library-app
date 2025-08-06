"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/api";
import { PublisherWithBooks } from "@/lib/types";
import Header from "@/components/header/header";
import styles from "./page.module.css";
import Image from "next/image";
const Page = ({}) => {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<PublisherWithBooks>();
  useEffect(() => {
    axiosClient
      .get(`/publishers/${params.id}`)
      .then((data) => {
        setData(data.data);
      })
      .catch((err) => console.log(err));
  }, [params.id]);
  return (
    <div className={styles.container}>
      <Header isSearch={false} title="Publisher With Details" />
      <div className={styles.imgContainer}>
        <Image
          src={data?.image ?? "/imgFallBack.581a9fe3.png"}
          alt={data?.name ?? "publisher picture"}
          fill
          unoptimized // <-- important when using external URLs like localhost
          priority
        />
      </div>

      <div className={styles.bookListContainer}>
        <h1>Details</h1>
        <div className={styles.detailContainer}>
          <p>Name: {data?.name}</p>
          <p>Founded Year: {data?.founded_year}</p>

          <p>Website: {data?.website}</p>
          <p>Email: {data?.email}</p>
          <p>Phone Number: {data?.phone}</p>
        </div>
        <h1>List of the books</h1>
        <ul>
          {data?.publisher_books.map((book) => (
            <li key={book.id}>{book.title}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Page;
