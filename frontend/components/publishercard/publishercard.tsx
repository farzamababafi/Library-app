import styles from "./publishercard.module.css";
import Link from "next/link";
import Image from "next/image";
const Publishercard = ({
  name,
  website,
  foundedYear,
  id,
  image,
}: {
  name: string;
  website: string;
  foundedYear: string;
  id: string;
  image: string | null;
}) => {
  const imageUrl = image ?? "/imgFallBack.581a9fe3.png";
  return (
    <div>
      <Link className={styles.container} href={`/publishers/${id}`}>
        <div className={styles.imgContainer}>
          <Image
            src={imageUrl}
            alt={name}
            fill
            unoptimized // <-- important when using external URLs like localhost
            priority
          />
        </div>
        <h1>{name}</h1>
        <p>
          Website: <span>{website}</span>
        </p>
        <p>
          Founded year: <span>{foundedYear}</span>
        </p>
      </Link>
    </div>
  );
};

export default Publishercard;
