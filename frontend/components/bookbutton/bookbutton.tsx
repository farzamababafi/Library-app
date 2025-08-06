import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addItem, extractItem } from "@/lib/redux/slices/cardSlice";
import { Book } from "@/lib/types";
import { Button } from "../ui/button";
import styles from "./bookbutton.module.css";
const Bookbutton = ({ data }: { data: Book }) => {
  const count = useAppSelector((state) => {
    const item = state.card.find((item) => item.id === data.id);
    return item ? item.count : 0;
  });
  const dispatch = useAppDispatch();
  return (
    <div className={styles.btnContainer}>
      {count == 0 ? (
        <Button
          onClick={() =>
            data &&
            dispatch(
              addItem({
                id: data.id,
                title: data.title,
                is_available: data.is_available,
                price: data.price,
                image: data.image,
                created_at: data.created_at,
              })
            )
          }
          disabled={!data?.is_available}
        >
          Add
        </Button>
      ) : (
        <div>
          <Button
            onClick={() =>
              data &&
              dispatch(
                extractItem({
                  id: data.id,
                })
              )
            }
            size="icon"
            disabled={!data?.is_available}
          >
            -
          </Button>
          <p>{count}</p>
          <Button
            onClick={() =>
              data &&
              dispatch(
                addItem({
                  id: data.id,
                  title: data.title,
                  is_available: data.is_available,
                  price: data.price,
                  image: data.image,
                  created_at: data.created_at,
                })
              )
            }
            size="icon"
            disabled={!data?.is_available}
          >
            +
          </Button>
        </div>
      )}
    </div>
  );
};

export default Bookbutton;
