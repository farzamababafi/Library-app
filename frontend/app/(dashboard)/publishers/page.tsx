"use client";
import { NextPage } from "next";
import { useSearchParams } from "next/navigation";
import Header from "@/components/header/header";
import { useEffect, useState } from "react";
import axiosClient from "@/lib/api";
import styles from "./page.module.css";
import { type Publisher } from "@/lib/types";
import Publishercard from "@/components/publishercard/publishercard";
const Page: NextPage = ({}) => {
  const [data, setData] = useState<Publisher[]>([]);
  const searchParams = useSearchParams().get("search");
  let searchparam = "";
  if (searchParams !== null && searchParams !== "") searchparam = searchParams;
  useEffect(() => {
    if (searchparam) {
      axiosClient
        .get(`/publishers?search=${searchparam}`)
        .then((data) => setData(data.data))
        .catch((err) => console.log(err));
    } else {
      axiosClient
        .get("/publishers/")
        .then((data) => {
          setData(data.data);
        })
        .catch((err) => console.log(err));
    }
  }, [searchparam]);
  return (
    <div>
      <Header title="Publishers" isSearch={true} />
      <div className={styles.container}>
        {data.map((publisher) => (
          <Publishercard
            id={publisher.id}
            key={publisher.id}
            name={publisher.name}
            website={publisher.website}
            foundedYear={publisher.founded_year}
            image={publisher.image}
          />
        ))}
      </div>
    </div>
  );
};

export default Page;
