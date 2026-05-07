import React from "react";
import classes from "./Footer.module.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // በቀስታ ወደ ላይ እንዲሄድ ያደርጋል
    });
  };

  return (
    <footer className={classes.footer_container}>
      {/* 1. Back to Top Button */}
      <div className={classes.back_to_top} onClick={scrollToTop}>
        Back to top
      </div>

      {/* 2. Footer Links Section */}
      <div className={classes.footer_links}>
        <div className={classes.footer_column}>
          <h3>Get to Know Us</h3>
          <ul>
            <li>Careers</li>
            <li>Blog</li>
            <li>About Amazon</li>
            <li>Sustainability</li>
          </ul>
        </div>
        <div className={classes.footer_column}>
          <h3>Make Money with Us</h3>
          <ul>
            <li>Sell products on Amazon</li>
            <li>Sell on Amazon Business</li>
            <li>Become an Affiliate</li>
            <li>Advertise Your Products</li>
          </ul>
        </div>
        <div className={classes.footer_column}>
          <h3>Amazon Payment Products</h3>
          <ul>
            <li>Amazon Business Card</li>
            <li>Shop with Points</li>
            <li>Reload Your Balance</li>
            <li>Amazon Currency Converter</li>
          </ul>
        </div>
        <div className={classes.footer_column}>
          <h3>Let Us Help You</h3>
          <ul>
            <li>Amazon and COVID-19</li>
            <li>Your Account</li>
            <li>Your Orders</li>
            <li>Shipping Rates & Policies</li>
          </ul>
        </div>
      </div>

      {/* 3. Logo and Bottom Copyright Section */}
      <div className={classes.footer_bottom}>
        <img
          src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="amazon logo"
        />
        
        <div className={classes.footer_copy}>
          <ul>
            <li>Conditions of Use</li>
            <li>Privacy Notice</li>
            <li>Your Ads Privacy Choices</li>
          </ul>
          <p>© 1996-2024, Amazon.com, Inc. or its affiliates <h3 className={classes.tom}></h3></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
