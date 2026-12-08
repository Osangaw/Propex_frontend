import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import store from "./store";
import { isUserLoggedIn } from "./actions/auth.Action";
import { getBookmarks } from "./actions/listing.Action";

import Home from "./components/homepage";
import Signup from "./components/signup";
import Login from "./components/signin";
import CreateListing from "./components/createlisting";
import PropertiesPage from "./components/properties";
import PropertyDetails from "./components/propertydetails";
import Layout from "./components/layout";
import ForgotPassword from "./components/forgotpassword";
import ResetPassword from "./components/resetpassword";
import MyListings from "./components/mylistings";
import EditListing from "./components/editlisting";
import SavedListings from "./components/savedlistings";

window.store = store;

const PrivateRoute = ({ children }) => {
  const auth = useSelector((state) => state.auth || {});
  const token = localStorage.getItem("token");
  const location = useLocation();

  if (!auth.authenticate && !token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};

function App() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth || {});

  // Persistent login check on page refresh
  useEffect(() => {
    if (!auth.authenticate) {
      dispatch(isUserLoggedIn());
    }
  }, [auth.authenticate, dispatch]);

  // Sync saved bookmarks whenever user is authenticated
  useEffect(() => {
    if (auth.authenticate) {
      dispatch(getBookmarks());
    }
  }, [auth.authenticate, dispatch]);

  return (
    <div>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/create-listing"
            element={
              <PrivateRoute>
                <CreateListing />
              </PrivateRoute>
            }
          />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route
            path="/my-listings"
            element={
              <PrivateRoute>
                <MyListings />
              </PrivateRoute>
            }
          />
          <Route
            path="/edit-listing/:id"
            element={
              <PrivateRoute>
                <EditListing />
              </PrivateRoute>
            }
          />
          <Route
            path="/saved-listings"
            element={
              <PrivateRoute>
                <SavedListings />
              </PrivateRoute>
            }
          />
        </Routes>
      </Layout>
    </div>
  );
}

export default App;