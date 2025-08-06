"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/api";
import Header from "@/components/header/header";
import styles from "./page.module.css";
import { FullBook } from "@/lib/types";
import Bookbutton from "@/components/bookbutton/bookbutton";
import Image from "next/image";
const Page = ({}) => {
  const params = useParams<{ id: string }>();
  const [data, setData] = useState<FullBook>();

  useEffect(() => {
    axiosClient
      .get(`/books/${params.id}`)
      .then((data) => {
        setData(data.data);
      })
      .catch((err) => console.log(err));
  }, [params.id]);
  return (
    <div className={styles.container}>
      <Header isSearch={false} title="Book With Details" />
      <div className={styles.imgwithDetailContainer}>
        <div className={styles.imgContainer}>
          <Image
            src={data?.image ?? "/imgFallBack.581a9fe3.png"}
            alt={data?.title ?? "book picture"}
            fill
            unoptimized // <-- important when using external URLs like localhost
            priority
          />
        </div>
        <div className={styles.infoCintainer}>
          <h1>{data?.title}</h1>
          <p>Author: {data?.author_name}</p>
          <p>Publisher: {data?.publisher_name}</p>
          <p>Category: {data?.category}</p>
          <p>Pages: {data?.pages}</p>
          <p>Edition: {data?.edition}</p>
          <p>Language: {data?.language}</p>
        </div>
      </div>
      <div className={styles.summaryContainer}>
        <p>{data?.summary} </p>
      </div>
      <div className={styles.addContainer}>
        {data?.is_available ? <p>Stock: {data.stock}</p> : <p>Not available</p>}
        <p>price: {data?.price}$</p>
      </div>
      {data && (
        <Bookbutton
          data={{
            id: data.id,
            title: data.title,
            is_available: data.is_available,
            price: data.price,
            image: data.image,
            created_at: data.created_at,
          }}
        />
      )}
    </div>
  );
};

export default Page;
