import {
  takeEvery,
  fork,
  put,
  all,
  call,
  actionChannel,
  take,
} from "redux-saga/effects";

import {
  ALL_CUSTOMER_LIST,
  CUSTOMER_LIST_FAILURE,
  CUSTOMER_LIST_SUCCESS,
  DOWNLOAD_INVOICE,
  DOWNLOAD_EMAIL_INVOICE,
} from "./actionTypes";

import {
  allCustomersListSuccess,
  allCustomersListFailure,
  allCustomersList,
  downloadInvoiceSuccess,
  downloadEmailInvoiceSuccess,
} from "../actions";

import { getAllCustomers, getAllDownloadInvoice, getAllDownloadEmailInvoice } from "../../helpers/Auth";
import { showToast, showLoader } from "../actions";

function* allCustomers({ payload: { data } }) {
  // yield put(showLoader(true));
  try {
    const response = yield call(getAllCustomers, data);
    if (response.status === 200) {
      yield put(allCustomersListSuccess(response.payload));
    }
  } catch (error) {
    // yield put(showLoader(false));
    yield put(allCustomersListFailure(error));
  }
}


function* downloadAllinvoice({ payload: { data } }) {
  try {
    const response = yield call(getAllDownloadInvoice, data);
    if (response.status === 200) {
      yield put(downloadInvoiceSuccess(response.payload));


    }
  } catch (error) {
    yield put(showLoader(false));
  }
}
function* downloadEmailAllinvoice({ payload: { data } }) {
  try {
    console.log('yyyy')
    yield put(showLoader(true));

    const response = yield call(getAllDownloadEmailInvoice, data);
    if (response.status === 200) {
      yield put(downloadEmailInvoiceSuccess(response.payload));
      console.log('nnnn')

      yield put(showLoader(false));

    }
  } catch (error) {
    // yield put(showLoader(false));
  }
}

export function* customer() {
  yield takeEvery(ALL_CUSTOMER_LIST, allCustomers);
  yield takeEvery(DOWNLOAD_INVOICE, downloadAllinvoice);
  yield takeEvery(DOWNLOAD_EMAIL_INVOICE, downloadEmailAllinvoice);
}

export default customer;
