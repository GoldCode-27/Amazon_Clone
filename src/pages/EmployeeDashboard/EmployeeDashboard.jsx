import React, { useState, useEffect } from "react";
import classes from "./EmployeeDashboard.module.css";
import { db } from "../../utils/firebase";
import {
  collectionGroup,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import Currencyformat from "../../Components/Currencyformat/Currencyformat";
import LayOut from "../../Components/LayOut/LayOut";

function EmployeeDashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const q = query(collectionGroup(db, "orders"), orderBy("created", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          data: doc.data(),
          ref: doc.ref,
        })),
      );
    });

    return () => unsubscribe();
  }, []);

  const handleStatusChange = async (orderRef, newStatus) => {
    try {
      await updateDoc(orderRef, { status: newStatus });
    } catch (error) {
      console.log("Error updating status:", error);
    }
  };

  return (
    <LayOut>
      <div className={classes.dashboard_container}>
        <div className={classes.dashboard_header}>
          <h1>Employee Delivery Portal</h1>
          <p>Manage and Track Customer Shipments</p>
        </div>

        <div className={classes.orders_wrapper}>
          {orders.length === 0 ? (
            <div className={classes.no_orders}>
              No orders found in the system.
            </div>
          ) : (
            <div className={classes.table_responsive}>
              <table className={classes.orders_table}>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer & Address</th>
                    <th>Total Amount</th>
                    <th>Current Status</th>
                    <th>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <span className={classes.order_id}>
                          #{order.id.slice(0, 10)}...
                        </span>
                      </td>
                      <td>
                        {new Date(
                          order.data.created * 1000,
                        ).toLocaleDateString()}
                      </td>
                      <td>
                        <div className={classes.address_info}>
                          <strong>
                            {order.data.deliveryAddress?.city || "N/A"}
                          </strong>
                          <span>
                            {order.data.deliveryAddress?.street || "N/A"}
                          </span>
                        </div>
                      </td>
                      <td>
                        <Currencyformat amount={order.data.amount} />
                      </td>
                      <td>
                        <span
                          className={`${classes.status_badge} ${classes[order.data.status || "Processing"]}`}
                        >
                          {order.data.status || "Processing"}
                        </span>
                      </td>
                      <td>
                        <select
                          className={classes.status_dropdown}
                          value={order.data.status || "Processing"}
                          onChange={(e) =>
                            handleStatusChange(order.ref, e.target.value)
                          }
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped (ተልኳል)</option>
                          <option value="Delivered">Delivered (ደረሰ)</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </LayOut>
  );
}

export default EmployeeDashboard;
