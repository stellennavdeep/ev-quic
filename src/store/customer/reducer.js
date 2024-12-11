import {
  ALL_CUSTOMER_LIST,
  CUSTOMER_LIST_FAILURE,
  CUSTOMER_LIST_SUCCESS,
  DOWNLOAD_INVOICE_SUCCESS,
  DOWNLOAD_EMAIL_INVOICE_SUCCESS,
} from "./actionTypes";

const initialState = {
  loading: false,
  list: [],
  error: null,
  invoiceData: {},
  sentEmail: false,
};

const customerList = (state = initialState, action) => {
  switch (action.type) {
    case ALL_CUSTOMER_LIST:
      return {
        ...state,
        loading: true,
      };
    case CUSTOMER_LIST_SUCCESS:
      return {
        ...state,
        loading: false,
        list: action.payload,
        error: null,
      };
    case CUSTOMER_LIST_FAILURE:
      return {
        ...state,
        loading: false,
        list: [],
        error: action.payload,
      };
    case DOWNLOAD_INVOICE_SUCCESS:
      return {
        ...state,
        invoiceData: action.payload,
      };
    case DOWNLOAD_EMAIL_INVOICE_SUCCESS:
      return {
        ...state,
        sentEmail: true
      };
    default:
      return state;
  }
};

export default customerList;
