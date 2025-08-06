import styles from "./authorcard.module.css";
import Link from "next/link";
import Image from "next/image";
type Author = {
  fullName: string;
  id: string;
  image?: string | null;
};
const Authorcard = ({ fullName, id, image }: Author) => {
  const imageUrl = image ?? "/imgFallBack.581a9fe3.png";
  return (
    <div>
      <Link className={styles.container} href={`/authors/${id}`}>
        <div className={styles.imgContainer}>
          <Image
            src={imageUrl}
            alt={fullName}
            width={130}
            height={130}
            unoptimized // <-- important when using external URLs like localhost
            priority
          />
        </div>
        <h1>{fullName}</h1>
      </Link>
    </div>
  );
};

export default Authorcard;
