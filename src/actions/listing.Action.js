import { listingConstants } from "./constants";
import api from "./axios";

export const getAllListings = () => {
  return async (dispatch) => {
    dispatch({ type: listingConstants.GET_ALL_LISTINGS_REQUEST });
    try {
      const res = await api.get("/homes/all");
      if (res.status === 200) {
        dispatch({
          type: listingConstants.GET_ALL_LISTINGS_SUCCESS,
          payload: { listings: res.data.homes },
        });
      }
    } catch (error) {
      console.error("Error fetching listings:", error);
      dispatch({
        type: listingConstants.GET_ALL_LISTINGS_FAILURE,
        payload: { error: "Failed to load listings" },
      });
    }
  };
};

export const createListing = (formData) => {
  return async (dispatch) => {
    dispatch({ type: listingConstants.CREATELISTING_REQUEST });
    try {
      const token = localStorage.getItem("token");
      const res = await api.post("/homes/create", formData, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });

      if (res.status === 201 || res.status === 200) {
        dispatch({
          type: listingConstants.CREATELISTING_SUCCESS,
          payload: {
            message: res.data.message || "New property listed successfully",
            listing: res.data.home,
          },
        });
      }
    } catch (error) {
      console.error("Error creating listing:", error);
      dispatch({
        type: listingConstants.CREATELISTING_FAILURE,
        payload: {
          error:
            error.response?.data?.message || "Failed to publish property listing.",
        },
      });
    }
  };
};

export const getProductDetailsById = (payload) => {
  return async (dispatch) => {
    dispatch({ type: listingConstants.GET_PRODUCT_DETAILS_BY_ID_REQUEST });
    try {
      const { id } = payload.params;
      const res = await api.get(`/homes/home/${id}`);
      if (res.status === 200) {
        dispatch({
          type: listingConstants.GET_PRODUCT_DETAILS_BY_ID_SUCCESS,
          payload: { productDetails: res.data.home },
        });
      }
    } catch (error) {
      dispatch({
        type: listingConstants.GET_PRODUCT_DETAILS_BY_ID_FAILURE,
        payload: {
          error: error.response?.data?.message || "Failed to load details",
        },
      });
    }
  };
};

export const getMyListings = () => async (dispatch) => {
  dispatch({ type: "GET_MY_LISTINGS_REQUEST" });
  try {
    const token = localStorage.getItem("token");
    const res = await api.get("/homes/my-listings", {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch({
      type: "GET_MY_LISTINGS_SUCCESS",
      payload: { myListings: res.data.homes },
    });
  } catch (error) {
    dispatch({
      type: "GET_MY_LISTINGS_FAILURE",
      payload: {
        error: error.response?.data?.message || "Failed to load your listings",
      },
    });
  }
};

export const editListing = (id, formData) => async (dispatch) => {
  dispatch({ type: "EDIT_LISTING_REQUEST" });
  try {
    const token = localStorage.getItem("token");
    const res = await api.put(`/homes/home/${id}`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch({
      type: "EDIT_LISTING_SUCCESS",
      payload: {
        message: res.data.message,
        listing: res.data.home,
      },
    });
  } catch (error) {
    dispatch({
      type: "EDIT_LISTING_FAILURE",
      payload: {
        error: error.response?.data?.message || "Failed to update property",
      },
    });
  }
};

export const deleteListing = (id) => async (dispatch) => {
  dispatch({ type: "DELETE_LISTING_REQUEST" });
  try {
    const token = localStorage.getItem("token");
    const res = await api.delete(`/homes/home/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch({
      type: "DELETE_LISTING_SUCCESS",
      payload: {
        message: res.data.message,
        deletedId: id,
      },
    });
  } catch (error) {
    dispatch({
      type: "DELETE_LISTING_FAILURE",
      payload: {
        error: error.response?.data?.message || "Failed to delete property",
      },
    });
  }
};
export const getBookmarks = () => {
  return async (dispatch) => {
    dispatch({ type: listingConstants.GET_BOOKMARKS_REQUEST });
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/homes/bookmarks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 200) {
        dispatch({
          type: listingConstants.GET_BOOKMARKS_SUCCESS,
          payload: {
            bookmarks: res.data.homes || [],
            bookmarkIds: res.data.bookmarkIds || [],
          },
        });
      }
    } catch (error) {
      dispatch({
        type: listingConstants.GET_BOOKMARKS_FAILURE,
        payload: {
          error: error.response?.data?.message || "Failed to load bookmarks",
        },
      });
    }
  };
};

export const toggleBookmark = (id) => {
  return async (dispatch) => {
    dispatch({ type: listingConstants.TOGGLE_BOOKMARK_REQUEST });
    try {
      const token = localStorage.getItem("token");
      const res = await api.post(
        `/homes/bookmark/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.status === 200) {
        dispatch({
          type: listingConstants.TOGGLE_BOOKMARK_SUCCESS,
          payload: {
            message: res.data.message,
            bookmarks: res.data.bookmarks || [],
            bookmarkIds: res.data.bookmarkIds || [],
          },
        });
      }
    } catch (error) {
      dispatch({
        type: listingConstants.TOGGLE_BOOKMARK_FAILURE,
        payload: {
          error: error.response?.data?.message || "Could not update bookmark",
        },
      });
    }
  };
};