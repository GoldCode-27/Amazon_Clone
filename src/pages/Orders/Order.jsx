import React, { useContext, useEffect, useState } from "react";
import LayOut from "../../Components/LayOut/LayOut";
import classes from "./Order.module.css";
import { db } from "../../utils/firebase";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/product/ProductCard";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

function Order() {
  const [{ user }, dispatch] = useContext(DataContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) {
      const ordersRef = collection(db, "users", user?.uid, "orders");
      const q = query(ordersRef, orderBy("created", "desc"));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        setOrders(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            data: doc.data(),
          })),
        );
      });

      return () => unsubscribe();
    } else {
      setOrders([]);
    }
  }, [user]);

  return (
    <LayOut>
      <section className={classes.container}>
        <div className={classes.orders__container}>
          <h2>Your Orders</h2>
          {orders?.length === 0 && (
            <div style={{ padding: "20px" }}>You don't have orders yet.</div>
          )}

          <div className={classes.orders_list}>
            {orders?.map((eachOrder) => (
              <div key={eachOrder.id} className={classes.order_item}>
                <div className={classes.order_header}>
                  <div>
                    <p>
                      <strong>Order ID:</strong> <small>{eachOrder?.id}</small>
                    </p>
                    <p className={classes.order_date}>
                      Ordered on:{" "}
                      {new Date(
                        eachOrder?.data?.created * 1000,
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div className={classes.order_status}>
                    <span>Status: </span>
                    <span
                      className={`${classes.status_badge} ${classes[eachOrder?.data?.status?.replace(" ", "") || "Processing"]}`}
                    >
                      {eachOrder?.data?.status || "Processing"}
                    </span>
                  </div>
                </div>

                <hr />

                <div className={classes.order_products}>
                  {eachOrder?.data?.basket?.map((order) => (
                    <ProductCard flex={true} product={order} key={order.id} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LayOut>
  );
}

export default Order;
