import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import { db } from "../../utils/firebase";
import { doc, getDoc } from "firebase/firestore";

const AdminProtectedRoute = ({ children, requiredRole }) => {
  const [{ user }] = useContext(DataContext);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkRole = async () => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setRole(userDoc.data().role);
          }
        } catch (error) {
          console.log(error);
        }
      }
      setLoading(false);
    };

    checkRole();
  }, [user]);

  if (loading) {
    return <p>Loading Security...</p>;
  }

  if (!user) {
    return <Navigate to="/auth" state={{ msg: "Please login first" }} />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminProtectedRoute;
