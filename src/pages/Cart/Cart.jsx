import React, { useContext } from "react";
import LayOut from "../../Components/LayOut/LayOut";
import { Link } from "react-router-dom";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/product/ProductCard";
import classes from "./Cart.module.css";
import Currencyformat from "../../Components/Currencyformat/Currencyformat";
import {Type} from '../../utils/action.type'

function Cart() {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  const total = basket.reduce((amount, item) => {
    return item.price * item.amount + amount;
  }, 0);


const increment =(item)=>{
  dispatch({
    type:Type.ADD_TO_BASKET,
    item
  })
}


const decrement = (id) => {
  dispatch({
    type: Type.REMOVE_FROM_BASKET,
    id,
  });
};





  return (
    <LayOut>
      <section className={classes.cart_container}>
        <div className={classes.cart_header}>
          <h2>Hello {user?.email?.split("@")[0] || "Guest"}</h2>
          <h3>Your Shopping basket</h3>

          {basket?.length === 0 ? (
            <div className={classes.empty_cart}>
              <div className={classes.short_line}></div>
              <p>Your basket is empty</p>
              <Link to="/">Start Shopping</Link>
            </div>
          ) : (
            <>
              <hr />
              {basket?.map((item, i) => (
                <section className={classes.cart_product}>
                  {/* 1. የምርቱ ካርድ */}
                  <ProductCard
                    key={i}
                    product={item}
                    renderDesc={true}
                    renderAdd={false}
                    flex={true}
                  />

                  <div className={classes.btn_container}>
                    <button
                      className={classes.btn}
                      onClick={() => increment(item)}
                    >
                      +
                    </button>
                    <span>{item.amount}</span>
                    <button
                      className={classes.btn}
                      onClick={() => decrement(item.id)}
                    >
                      -
                    </button>
                  </div>
                </section>
              ))}
            </>
          )}
        </div>

        {basket?.length !== 0 && (
          <div className={classes.subtotal}>
            <div>
              <p>Subtotal ({basket?.length} items): </p>
              <Currencyformat amount={total} />
            </div>
            <span>
              <input type="checkbox" />
              <small>This order contains a gift</small>
            </span>
            <Link to="/payment">Continue to checkout</Link>
          </div>
        )}
      </section>
    </LayOut>
  );
}

export default Cart;
