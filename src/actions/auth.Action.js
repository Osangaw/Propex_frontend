import { authConstants } from "./constants";
import api from "./axios";

export const signup = (userData) => {
  return async (dispatch) => {
    dispatch({ type: authConstants.SIGNUP_REQUEST });
    try {
      const res = await api.post("/auth/signup", userData);
      if (res.status === 201) {
        dispatch({
          type: authConstants.SIGNUP_SUCCESS,
          payload: { message: res.data.message },
        });
      }
    } catch (error) {
      const data = error.response?.data;

      // Extract specific validation details if they exist
      let errorMsg = data?.message || "Signup failed. Please try again.";

      if (data?.errors) {
        if (Array.isArray(data.errors)) {
          errorMsg = data.errors.join(", ");
        } else if (typeof data.errors === "object") {
          errorMsg = Object.values(data.errors)[0];
        }
      }

      dispatch({
        type: authConstants.SIGNUP_FAILURE,
        payload: { error: errorMsg },
      });
    }
  };
};

export const login = (credentials) => {
  return async (dispatch) => {
    dispatch({ type: authConstants.LOGIN_REQUEST });
    try {
      const res = await api.post("/auth/signin", credentials);
      if (res.status === 200) {
        const { token, user } = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        dispatch({
          type: authConstants.LOGIN_SUCCESS,
          payload: { token, user },
        });
      }
    } catch (error) {
      const rawMessage = error.response?.data?.message;
      const errorMessage =
        typeof rawMessage === "string"
          ? rawMessage
          : rawMessage
            ? Object.values(rawMessage).flat().join(", ")
            : "Unable to sign in. Please try again.";

      dispatch({
        type: authConstants.LOGIN_FAILURE,
        payload: { error: errorMessage },
      });
    }
  };
};
// LOGOUT ACTION
export const signout = () => {
  return async (dispatch) => {
    dispatch({ type: authConstants.LOGOUT_REQUEST });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch({ type: authConstants.LOGOUT_SUCCESS });
  };
};

// INITIAL AUTH CHECK (Keep user logged in on page refresh)
export const isUserLoggedIn = () => {
  return async (dispatch) => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      try {
        const user = JSON.parse(storedUser);
        dispatch({
          type: authConstants.LOGIN_SUCCESS,
          payload: { token, user },
        });
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        dispatch({ type: authConstants.LOGOUT_SUCCESS });
      }
    } else {
      dispatch({ type: authConstants.LOGOUT_SUCCESS });
    }
  };
};