import styles from "./bookcard.module.css";
import Link from "next/link";
import Image from "next/image";
import { Book } from "@/lib/types";
import Bookbutton from "../bookbutton/bookbutton";
const Bookcard = ({ book }: { book: Book }) => {
  const imageUrl = book.image ?? "/imgFallBack.581a9fe3.png";
  return (
    <div className={styles.container}>
      <Link href={`/books/${book.id}`}>
        <div className={styles.imgContainer}>
          {!book.is_available && (
            <p className={styles.outoforder}>Out Of Stock</p>
          )}

          <Image
            src={imageUrl}
            alt={book.title}
            fill
            unoptimized // <-- important when using external URLs like localhost
            priority
          />
        </div>
        <h1>{book.title}</h1>
      </Link>
      <div className={styles.addContainer}>
        <p>
          <span>{book.price}</span>$
        </p>
        <Bookbutton data={book} />
      </div>
    </div>
  );
};

export default Bookcard;
