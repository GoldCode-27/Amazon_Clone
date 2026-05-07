import React, { useState, useEffect, useContext } from "react";
import classes from "./SuperAdmin.module.css";
import { db } from "../../utils/firebase";
import {
  collection,
  collectionGroup,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";
import Currencyformat from "../../Components/Currencyformat/Currencyformat";
import LayOut from "../../Components/LayOut/LayOut";
import { DataContext } from "../../Components/DataProvider/DataProvider";

function SuperAdmin() {
  const [{ user }] = useContext(DataContext);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
  });

  useEffect(() => {
    const ordersQuery = query(
      collectionGroup(db, "orders"),
      orderBy("created", "desc"),
    );
    const unsubscribeOrders = onSnapshot(ordersQuery, (snapshot) => {
      const ordersData = snapshot.docs.map((doc) => ({
        id: doc.id,
        data: doc.data(),
        ref: doc.ref,
      }));

      setOrders(ordersData);

      const revenueInCents = ordersData.reduce(
        (acc, curr) => acc + (curr.data.amount || 0),
        0,
      );

      setStats((prev) => ({
        ...prev,
        totalRevenue: revenueInCents / 100,
        totalOrders: snapshot.size,
      }));
    });

    const usersQuery = query(collection(db, "users"));
    const unsubscribeUsers = onSnapshot(usersQuery, (snapshot) => {
      setUsers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setStats((prev) => ({ ...prev, totalUsers: snapshot.size }));
    });

    return () => {
      unsubscribeOrders();
      unsubscribeUsers();
    };
  }, []);

  const toggleRole = async (userId, currentRole) => {
    try {
      const newRole = currentRole === "employee" ? "user" : "employee";
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, { role: newRole });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <LayOut>
      <div className={classes.admin_container}>
        <h1>Super Admin Dashboard</h1>

        <div className={classes.stats_grid}>
          <div className={classes.stat_card}>
            <h3>Total Revenue</h3>
            <p>
              <Currencyformat amount={stats.totalRevenue} />
            </p>
          </div>
          <div className={classes.stat_card}>
            <h3>Total Orders</h3>
            <p>{stats.totalOrders}</p>
          </div>
          <div className={classes.stat_card}>
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
        </div>

        <section className={classes.management_section}>
          <h2>User Management</h2>
          <div className={classes.table_wrapper}>
            <table className={classes.admin_table}>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Current Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`${classes.role_badge} ${classes[u.role]}`}
                      >
                        {u.role || "user"}
                      </span>
                    </td>
                    <td>
                      {u.id !== user?.uid ? (
                        <button
                          onClick={() => toggleRole(u.id, u.role)}
                          className={
                            u.role === "employee"
                              ? classes.remove_btn
                              : classes.promote_btn
                          }
                        >
                          {u.role === "employee"
                            ? "Remove Employee Role"
                            : "Make Employee"}
                        </button>
                      ) : (
                        <span style={{ fontWeight: "bold", color: "#007185" }}>
                          You (Super Admin)
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={classes.management_section}>
          <h2>All Orders History</h2>
          <div className={classes.table_wrapper}>
            <table className={classes.admin_table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <small>{order.id}</small>
                    </td>
                    <td>
                      <Currencyformat
                        amount={Number(order.data.amount) / 100}
                      />
                    </td>
                    <td>
                      <span
                        className={`${classes.status_badge} ${classes[order.data.status?.replace(" ", "") || "Processing"]}`}
                      >
                        {order.data.status || "Processing"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </LayOut>
  );
}

export default SuperAdmin;
