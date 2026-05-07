import React, { useContext } from "react";
import classes from "./product.module.css";
import Rating from "@mui/material/Rating";
import Currencyformat from "../Currencyformat/Currencyformat";
import { Link } from "react-router-dom";
import { DataContext, DataProvider } from "../DataProvider/DataProvider";
import { Type } from "../../utils/action.type";
function ProductCard({ product, flex, renderDesc, renderAdd }) {
  if (!product) {
    return null;
  }
  const { image, thumbnail, title, id, rating, price, description } = product;

const [state, dispatch] = useContext(DataContext) 

const addToBasket = () => {
  dispatch({
    type:Type.ADD_TO_BASKET, 
    item:{
     image, thumbnail, title, id, rating, price, description
    }
  } )
}



  return (
    <div
      className={`${classes.card_container} ${flex ? classes.product_flexed : ""}`}
    >
      <Link to={`/products/${id}`}>
        <img
          src={image || thumbnail}
          alt={title}
          className={classes.img_container}
        />
      </Link>

      <div className={classes.product_details_content}>
        <h3>{title}</h3>

        {renderDesc && (
          <div style={{ maxWidth: "750px", padding: "10px 0" }}>
            {description}
          </div>
        )}

        <div className={classes.rating}>
          <Rating
            name="half-rating-read"
            value={rating?.rate || 0}
            precision={0.1}
            readOnly
          />
          <small>{rating?.count}</small>
        </div>

        <div>
          <Currencyformat amount={price} />
        </div>
        {renderAdd && (
          <button className={classes.button} onClick={addToBasket}>
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
