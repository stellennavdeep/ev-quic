import {
  ALL_CUSTOMER_LIST,
  CUSTOMER_LIST_FAILURE,
  CUSTOMER_LIST_SUCCESS,
  DOWNLOAD_INVOICE_SUCCESS,
  DOWNLOAD_INVOICE,
  DOWNLOAD_EMAIL_INVOICE,
  DOWNLOAD_EMAIL_INVOICE_SUCCESS,
  EMAIL_SENT
} from "./actionTypes";

export const allCustomersList = (data) => {
  return {
    type: ALL_CUSTOMER_LIST,
    payload: { data },

  };
};



export const emailSent = (data) => {
  return {
    type: EMAIL_SENT,
    payload: { data },

  };
};

export const downloadInvoice = (data) => {
  return {
    type: DOWNLOAD_INVOICE,
    payload: { data },

  };
};



export const downloadInvoiceSuccess = (list) => {
  return {
    type: DOWNLOAD_INVOICE_SUCCESS,
    payload: list,
  };
};

export const downloadEmailInvoice = (data) => {
  return {
    type: DOWNLOAD_EMAIL_INVOICE,
    payload: { data },

  };
};


export const downloadEmailInvoiceSuccess = (list) => {
  return {
    type: DOWNLOAD_EMAIL_INVOICE_SUCCESS,
    payload: list,
  };
};

export const allCustomersListFailure = (error) => {
  return {
    type: CUSTOMER_LIST_FAILURE,
    payload: error,
  };
};
export const allCustomersListSuccess = (list) => {
  return {
    type: CUSTOMER_LIST_SUCCESS,
    payload: list,
  };
};
