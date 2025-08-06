"use client";
import { NextPage } from "next";
import axiosClient from "@/lib/api";
import Header from "@/components/header/header";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import Orderlist from "@/components/orderlists/orderlist";
import { clearCard } from "@/lib/redux/slices/cardSlice";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";
const Page: NextPage = ({}) => {
  const booksList = useAppSelector((state) => state.card);
  const dispatch = useAppDispatch();
  const totalPrice = booksList.reduce(
    (sum, book) => sum + book.count * book.price,
    0
  );
  const totalBooks = booksList.reduce((sum, book) => sum + book.count, 0);
  const handlePurchase = () => {
    const selectedBooks = booksList.map((book) => ({
      book: book.id,
      quantity: book.count,
    }));
    axiosClient
      .post("/transactions/", {
        items: selectedBooks,
      })
      .then(() => {
        dispatch(clearCard());
        alert("Purchase was successfull");
      })
      .catch((err) => {
        if (err.response.data) {
          alert(err.response.data[0]);
        } else {
          alert("Purchase was not successfull");
        }
      });
  };
  return (
    <div className={styles.container}>
      <Header title="Your Card" isSearch={false} />

      <div className={styles.orderlistContainer}>
        {booksList.length > 0 ? (
          <div className={styles.orderlistBox}>
            <h1>Your Orders</h1>
            <div>
              {booksList.map((book) => (
                <Orderlist key={book.id} data={book} count={book.count} />
              ))}
            </div>
            <div className={styles.footer}>
              <div className={styles.totalInfo}>
                <p>Total Cost: ${totalPrice}</p>
                <p>Total Books: {totalBooks}</p>
              </div>
              <div className={styles.btnContainer}>
                <Button onClick={handlePurchase}>Purchase</Button>
                <Button onClick={() => dispatch(clearCard())}>
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <h1>There is no book in your card</h1>
        )}
      </div>
    </div>
  );
};

export default Page;
