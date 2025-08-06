import { Book as typeBook } from "@/lib/types";
import styles from "./orderlist.module.css";
import { Book } from "lucide-react";
import Bookbutton from "../bookbutton/bookbutton";

const Orderlist = ({ data, count }: { data: typeBook; count: number }) => {
  return (
    <div className={styles.container}>
      <div className={styles.bookInfoContainer}>
        <Book className={styles.svg} size={52} />
        <div className={styles.bookInfo}>
          <h1>{data.title}</h1>
          <div>
            <p>Count: {count}</p>
            <p>Price: ${data.price}</p>
            <p>
              Total Cost: <span>{data.price * count}$</span>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.purchaseInfoContainer}>
        <Bookbutton data={data} />
      </div>
    </div>
  );
};

export default Orderlist;
