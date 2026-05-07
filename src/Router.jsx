import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing/Landing';
import Auth from "./pages/Auth/Auth";   
import Payment from './pages/Payment/Payment';
import SuperAdmin from './pages/SuperAdmin/SuperAdmin';
import EmployeeDashboard from './pages/EmployeeDashboard/EmployeeDashboard';
import Cart from './pages/Cart/Cart';
import Order from './pages/Orders/Order';
import Results from './pages/Results/Results';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import AdminProtectedRoute from './Components/AdminProtectedRoute/AdminProtectedRoute';
const stripePromise = loadStripe(
  "pk_test_51T8OCA4B6DQn6T3HhMSZPYyBJGGgnzWiyMDpc2j6W80XCoenMvs2OT8STf0SiY20FUjJQHLDLKmQUgwIrSTy8ACo00kTqYNDxp",
);


function Routering() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/payment"
          element={
            <ProtectedRoute
              msg={"you must log in to pay"}
              redirect={"/payment"}
            >
              <Elements stripe={stripePromise}>
                <Payment />
              </Elements>
            </ProtectedRoute>
          }
        />
        <Route path="/cart" element={<Cart />} />

        <Route
          path="/order"
          element={
            <ProtectedRoute
              msg={"you must log in to access your orders"}
              redirect={"/order"}
            >
              <Order />
            </ProtectedRoute>
          }
        />

        <Route path="/category/:categoryName" element={<Results />} />
        <Route path="/products/:productId" element={<ProductDetail />} />

        <Route
          path="/super-admin"
          element={
            <AdminProtectedRoute requiredRole="super-admin">
              <SuperAdmin />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/employee-dashboard"
          element={
            <AdminProtectedRoute requiredRole="employee">
              <EmployeeDashboard />
            </AdminProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default Routering
