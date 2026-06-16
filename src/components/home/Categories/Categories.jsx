import { Link } from "react-router-dom";
import { categories } from "../../../constrants/categories";
import styles from "./Categories.module.css";

const Categories = () => {
  return (
    <section className={styles.categoriesSection}>
      <div className={styles.heading}>
        <h2>Browse Categories</h2>
        <p>Choose invitation templates based on your event type</p>
      </div>

      <div className={styles.grid}>
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/cards/category/${category.slug}`}
            className={styles.card}
          >
            <h3>{category.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;