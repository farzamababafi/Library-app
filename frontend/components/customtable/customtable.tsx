"use client";

import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import styles from "./customtable.module.css";
import { Transaction } from "@/lib/types";

const Customtable = ({ dataList }: { dataList: Transaction[] }) => {
  const router = useRouter();
  return (
    <Table className={styles.tableContainer}>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created Date</TableHead>
          <TableHead className=" text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {dataList.map((data, index) => (
          <TableRow
            onClick={() =>
              router.push(`${window.location.pathname}/${data.id}`)
            }
            className={styles.tablerow}
            key={data.id}
          >
            <TableCell className="font-medium">{index + 1}</TableCell>
            <TableCell>{data.status}</TableCell>
            <TableCell>{data.transaction_date}</TableCell>
            <TableCell className="text-right">${data.total_price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">{dataList.length}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default Customtable;
