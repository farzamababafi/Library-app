import styles from "./header.module.css";
import { useState } from "react";
import Form from "next/form";
import { Input } from "../ui/input";
import { Search } from "lucide-react";
import { ChevronUp, ChevronDown } from "lucide-react";
type HeaderProps = {
  title: string;
  isSearch?: boolean;
  isOrder?: boolean;
};
const Header = ({ title, isSearch = false, isOrder = false }: HeaderProps) => {
  const [ascending, setAcsending] = useState(true);
  return (
    <div className={styles.container}>
      <h1>{title}</h1>

      <Form className={styles.form} action="">
        {isSearch ? (
          <>
            <Input name="search" />
            <button type="submit">
              <Search size={19} />
            </button>{" "}
          </>
        ) : (
          <></>
        )}
        {isOrder ? (
          <>
            <input
              type="hidden"
              name="ordering"
              value={ascending ? "-transaction_date" : "transaction_date"}
            />
            <button
              onClick={() => setAcsending((prev) => (prev = !prev))}
              type="submit"
            >
              Date
              {ascending ? <ChevronUp /> : <ChevronDown />}
            </button>
          </>
        ) : (
          <></>
        )}
      </Form>
    </div>
  );
};

export default Header;
