"use client";
import { NextPage } from "next";
import { useSearchParams } from "next/navigation";
import axiosClient from "@/lib/api";
import Header from "@/components/header/header";
import { useEffect, useState } from "react";
import { Transaction } from "@/lib/types";
import styles from "./page.module.css";
import Customtable from "@/components/customtable/customtable";
const Page: NextPage = ({}) => {
  const [data, setData] = useState<Transaction[]>([]);
  const searchParams = useSearchParams().get("ordering");
  let searchparam = "";
  if (searchParams !== null && searchParams !== "") searchparam = searchParams;
  useEffect(() => {
    if (searchparam) {
      axiosClient
        .get(`/transactions?ordering=${searchparam}`)
        .then((res) => {
          setData(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      axiosClient
        .get("/transactions/")
        .then((res) => {
          setData(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [searchparam]);
  return (
    <div className={styles.container}>
      <Header title="Orders" isOrder={true} />
      <div className={styles.tableContainer}>
        <Customtable dataList={data} />
      </div>
    </div>
  );
};

export default Page;
