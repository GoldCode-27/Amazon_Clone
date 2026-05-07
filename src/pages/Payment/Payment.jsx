import React, { useContext, useState } from "react";
import LayOut from "../../Components/LayOut/LayOut";
import classes from "./Payment.module.css";
import { ClipLoader } from "react-spinners";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/product/ProductCard";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import Currencyformat from "../../Components/Currencyformat/Currencyformat";
import { axiosInstance } from "../../Api/axios";
import { db } from "../../utils/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Type } from "../../utils/action.type";
import emailjs from "@emailjs/browser";

function Payment() {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  const [cardError, setCardError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const totalItem = basket?.reduce((amount, item) => {
    return item.amount + amount;
  }, 0);

  const total = basket.reduce((amount, item) => {
    return item.price * item.amount + amount;
  }, 0);

  const handleChange = (e) => {
    e?.error?.message ? setCardError(e?.error?.message) : setCardError("");
  };

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!stripe || !elements || !user) return;

    try {
      setProcessing(true);

      const response = await axiosInstance({
        method: "POST",
        url: `/payment/create?total=${total * 100}`,
      });

      const clientSecret = response.data?.clientSecret;

      const { paymentIntent, error: stripeError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        });

      if (stripeError) {
        setCardError(stripeError.message);
        setProcessing(false);
        return;
      }

      const cleanBasket = basket.map((item) => ({
        id: item.id || null,
        title: item.title || "No Title",
        price: item.price || 0,
        image: item.image || item.thumbnail || null,
        amount: item.amount || 1,
        description: item.description || null,
        rating: item.rating
          ? {
              rate: item.rating.rate || 0,
              count: item.rating.count || 0,
            }
          : null,
      }));

      await setDoc(doc(db, "users", user.uid, "orders", paymentIntent.id), {
        basket: cleanBasket,
        amount: paymentIntent.amount,
        created: paymentIntent.created,
        deliveryAddress: {
          street: address,
          city: city,
        },
      });

      const templateParams = {
        user_name: user?.email?.split("@")[0],
        order_id: paymentIntent.id,
        total_price: paymentIntent.amount / 100,
        user_email: user?.email,
      };

      emailjs
        .send(
          "service_2upm1jl",
          "template_vnozzsh",
          templateParams,
          "GD3Zc57scVvODhptx",
        )
        .then(
          (result) => {
            console.log("Email Sent!", result.status, result.text);
          },
          (error) => {
            console.log("Email Failed...", error);
          },
        );

      dispatch({
        type: Type.EMPTY_BASKET,
      });

      setProcessing(false);
      navigate("/order", { replace: true });
    } catch (error) {
      console.log(error);
      setProcessing(false);
    }
  };

  return (
    <LayOut>
      <div className={classes.payment_header}>Checkout ({totalItem}) items</div>

      <section className={classes.Payment}>
        <div className={classes.flex}>
          <h3>Delivery Address</h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width: "100%",
              maxWidth: "400px",
            }}
          >
            <div>{user?.email}</div>
            <input
              type="text"
              placeholder="Street Address (e.g., 123 Main St)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
              required
            />
            <input
              type="text"
              placeholder="City, Country (e.g., Addis Ababa, ET)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
              required
            />
          </div>
        </div>

        <div className={classes.flex}>
          <h3>Review items and delivery</h3>
          <div>
            {basket?.map((item, index) => (
              <ProductCard key={index} product={item} flex={true} />
            ))}
          </div>
        </div>

        <div className={classes.flex}>
          <h3>Payment methods</h3>
          <div className={classes.payment_card_container}>
            <div className={classes.Payment__details}>
              <form onSubmit={handlePayment}>
                {cardError && (
                  <small
                    style={{
                      color: "red",
                      paddingBottom: "10px",
                      display: "block",
                    }}
                  >
                    {cardError}
                  </small>
                )}

                <div
                  style={{
                    border: "1px solid #ddd",
                    padding: "10px",
                    borderRadius: "4px",
                    marginBottom: "10px",
                  }}
                >
                  <CardElement onChange={handleChange} />
                </div>

                <div className={classes.payment__price}>
                  <div>
                    <span style={{ display: "flex", gap: "10px" }}>
                      Total Order | <Currencyformat amount={total} />
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={
                      processing || !stripe || cardError || !address || !city
                    }
                  >
                    {processing ? (
                      <div className={classes.loading}>
                        <ClipLoader color="gray" size={12} />
                        <p>Please Wait ...</p>
                      </div>
                    ) : (
                      "Pay Now"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </LayOut>
  );
}

export default Payment;
