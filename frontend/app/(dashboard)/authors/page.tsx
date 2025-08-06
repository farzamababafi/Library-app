"use client";
import { NextPage } from "next";
import { useSearchParams } from "next/navigation";
import Header from "@/components/header/header";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/api";
import Authorcard from "@/components/authorcard/authorcard";
import styles from "./page.module.css";
import { Author } from "@/lib/types";
const Page: NextPage = ({}) => {
  const [data, setData] = useState<Author[]>([]);
  const searchParams = useSearchParams().get("search");
  let searchparam = "";
  if (searchParams !== null && searchParams !== "") searchparam = searchParams;
  useEffect(() => {
    if (searchparam) {
      axiosClient
        .get(`/authors?search=${searchparam}`)
        .then((data) => setData(data.data))
        .catch((err) => console.log(err));
    } else {
      axiosClient
        .get("/authors/")
        .then((data) => {
          setData(data.data);
          console.log(data.data);
        })
        .catch((err) => console.log(err));
    }
  }, [searchparam]);
  return (
    <div>
      <Header title="Authors" isSearch={true} />
      <div className={styles.container}>
        {data.map((author) => (
          <Authorcard
            id={author.id}
            key={author.id}
            fullName={author.full_name}
            image={author.image}
          />
        ))}
      </div>
    </div>
  );
};

export default Page;
