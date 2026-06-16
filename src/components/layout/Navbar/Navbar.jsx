import { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

import { categories } from "../../../constrants/categories";

import styles from "./Navbar.module.css";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link to="/">SUBHINVITES</Link>
      </div>

      <ul className={styles.navLinks}>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/cards">Cards</Link>
        </li>

        <li>
          <Link to="/blog">Blog</Link>
        </li>

        <li
          className={styles.dropdownContainer}
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <span className={styles.dropdownBtn}>
            More <FaChevronDown size={12} />
          </span>

          {showDropdown && (
            <div className={styles.dropdown}>
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/cards/category/${category.slug}`}
                  className={styles.dropdownItem}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          )}
        </li>
      </ul>

      <div className={styles.authButtons}>
        <Link to="/login" className={styles.loginBtn}>
          Login
        </Link>

        <Link to="/signup" className={styles.signupBtn}>
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;