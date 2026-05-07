import React, { useContext } from "react";
import classes from "./Header.module.css";
import { Link } from "react-router-dom";
import { BiSearch } from "react-icons/bi";
import LowerHeader from "./LowerHeader";
import { SlLocationPin } from "react-icons/sl";
import { BiCart } from "react-icons/bi";
import { DataContext } from "../DataProvider/DataProvider";
import {auth} from "../../utils/firebase"

function Header() {
  const [{basket, user}, dispatch] = useContext(DataContext);
  const totalItem = basket?.reduce((amount,item)=>{
    return item.amount + amount
  },0)

  return (
    <section className={classes.fixed}>
      <section className={classes.header_container}>
        {/*  (Logo) */}
        <div className={classes.logo_container}>
          <Link to="/">
            <img
              src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
              alt="amazon logo"
            />
          </Link>
          <div className={classes.delivery_container}>
            <SlLocationPin />
            <div>
              <p>Delivered to</p>
              <span>Ethiopia</span>
            </div>
          </div>
        </div>

        {/* 2. (Search) */}
        <div className={classes.search_container}>
          <select>
            <option value="all">All</option>
          </select>
          <input type="text" placeholder="Search Amazon" />
          <div className={classes.search_icon}>
            <BiSearch />
          </div>
        </div>

        {/* 3. (Nav items) */}
        <div className={classes.right_container}>
          <div className={classes.language}>
            <img
              src="https://pngimg.com/uploads/flags/flags_PNG14655.png"
              alt="USA flag"
            />
            <span>EN</span>
          </div>

          <Link to={!user && "/auth"} className={classes.nav_item}>
            <div>
              {user ? (
                <>
                  <p>Hello {user?.email?.split("@")[0]}</p>
                  <span onClick={()=>auth.signOut()}>Sign Out</span>
                </>
              ) : (
                <>
                  <p>Hello,Sign In</p>
                  <span>Account & Lists</span>
                </>
              )}
            </div>
          </Link>

          <Link to="/order" className={classes.nav_item}>
            <p>Returns</p>
            <span>& Orders</span>
          </Link>

          <Link to="/cart" className={classes.cart_container}>
            <BiCart size={35} />
            <span className={classes.cart_count}>{totalItem}</span>
            <span className={classes.cart_text}>Cart</span>
          </Link>
        </div>
      </section>
      <LowerHeader />
    </section>
  );
}

export default Header;
