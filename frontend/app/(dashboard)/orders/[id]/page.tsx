"use client";
import styles from "./page.module.css";
import axiosClient from "@/lib/api";
import { NextPage } from "next";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TransactionWithBooks } from "@/lib/types";
const Page: NextPage = () => {
  const [data, setData] = useState<TransactionWithBooks>();
  const params = useParams();
  const id = params?.id;
  useEffect(() => {
    axiosClient
      .get(`/transactions/${id}`)
      .then((result) => setData(result.data))
      .catch((err) => console.log(err));
  }, [id]);
  if (!data) return <div>Loading...</div>;

  return (
    <div className={styles.container}>
      <h1>Transaction Summary</h1>

      <section className={styles.transactionInfo}>
        <p>
          <strong>Transaction ID:</strong> {data.id}
        </p>
        <p>
          <strong>Date:</strong>
          {new Date(data.transaction_date).toDateString()}
        </p>
        <p>
          <strong>Status:</strong>
          <span
            className={`${styles.status} ${styles[data.status.toLowerCase()]}`}
          >
            {data.status}
          </span>
        </p>
        <p>
          <strong>Total Price:</strong> ${data.total_price.toFixed(2)}
        </p>
        <p>
          <strong>Last Updated:</strong>{" "}
          {new Date(data.updated_at).toUTCString()}
        </p>
      </section>

      <section className={styles.itemsList}>
        <h2>Purchased Items</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, index) => (
              <tr key={index}>
                <td>{item.book_title}</td>
                <td>{item.quantity}</td>
                <td>${item.book_price}</td>
                <td>${item.item_subtotal.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Page;
