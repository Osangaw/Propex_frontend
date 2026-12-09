import { listingConstants } from "../actions/constants";

const initState = {
  listings: [],
  myListings: [],
  productDetails: null,
  loading: false,
  error: null,
  message: "",
  bookmarks: [],
  bookmarkIds: [],
};

const listingReducer = (state = initState, action) => {
  switch (action.type) {
    case listingConstants.CREATELISTING_REQUEST:
    case listingConstants.GET_ALL_LISTINGS_REQUEST:
    case listingConstants.GET_MY_LISTINGS_REQUEST:
    case listingConstants.GET_PRODUCT_DETAILS_BY_ID_REQUEST:
    case listingConstants.EDIT_LISTING_REQUEST:
    case listingConstants.DELETE_LISTING_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        message: "",
      };

    case listingConstants.GET_ALL_LISTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        listings: action.payload.listings,
      };

    case listingConstants.GET_MY_LISTINGS_SUCCESS:
      return {
        ...state,
        loading: false,
        myListings: action.payload.myListings,
      };

    case listingConstants.CREATELISTING_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload.message,
        listings: action.payload.listing
          ? [action.payload.listing, ...state.listings]
          : state.listings,
        myListings: action.payload.listing
          ? [action.payload.listing, ...state.myListings]
          : state.myListings,
      };

    case listingConstants.EDIT_LISTING_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload.message,
        productDetails: action.payload.listing,
        listings: state.listings.map((item) =>
          item._id === action.payload.listing._id
            ? action.payload.listing
            : item,
        ),
        myListings: state.myListings.map((item) =>
          item._id === action.payload.listing._id
            ? action.payload.listing
            : item,
        ),
      };

    case listingConstants.DELETE_LISTING_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload.message,
        listings: state.listings.filter(
          (item) => item._id !== action.payload.deletedId,
        ),
        myListings: state.myListings.filter(
          (item) => item._id !== action.payload.deletedId,
        ),
      };

    case listingConstants.GET_PRODUCT_DETAILS_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        productDetails: action.payload.productDetails,
      };

    case listingConstants.CREATELISTING_FAILURE:
    case listingConstants.GET_ALL_LISTINGS_FAILURE:
    case listingConstants.GET_MY_LISTINGS_FAILURE:
    case listingConstants.GET_PRODUCT_DETAILS_BY_ID_FAILURE:
    case listingConstants.EDIT_LISTING_FAILURE:
    case listingConstants.DELETE_LISTING_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload.error,
      };

    case "CLEAR_PRODUCT_DETAILS":
      return {
        ...state,
        productDetails: null,
        error: null,
      };

    case "CLEAR_LISTING_MESSAGES":
      return {
        ...state,
        message: "",
        error: null,
      };

    case listingConstants.GET_BOOKMARKS_SUCCESS:
      return {
        ...state,
        loading: false,
        bookmarks: action.payload.bookmarks,
        bookmarkIds: action.payload.bookmarkIds.map(String),
      };

    case listingConstants.TOGGLE_BOOKMARK_SUCCESS:
      return {
        ...state,
        loading: false,
        message: action.payload.message,
        bookmarks: action.payload.bookmarks,
        bookmarkIds: action.payload.bookmarkIds.map(String),
      };

    default:
      return state;
  }
};

export default listingReducer;