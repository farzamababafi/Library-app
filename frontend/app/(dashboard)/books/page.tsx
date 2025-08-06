"use client";
import { NextPage } from "next";
import { useSearchParams } from "next/navigation";
import Header from "@/components/header/header";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/api";
import styles from "./page.module.css";
import Bookcard from "@/components/bookcard/bookcard";
import { type Book } from "@/lib/types";
const Page: NextPage = ({}) => {
  const [data, setData] = useState<Book[]>([]);
  const searchParams = useSearchParams().get("search");
  let searchparam = "";
  if (searchParams !== null && searchParams !== "") searchparam = searchParams;
  useEffect(() => {
    if (searchparam) {
      axiosClient
        .get(`/books?search=${searchparam}`)
        .then((data) => {
          setData(data.data);
        })
        .catch((err) => console.log(err));
    } else {
      axiosClient
        .get("/books/")
        .then((data) => {
          setData(data.data);
        })
        .catch((err) => console.log(err));
    }
  }, [searchparam]);
  return (
    <div>
      <Header title="Books" isSearch={true} />
      <div className={styles.container}>
        {data.map((book) => (
          <Bookcard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Page;
