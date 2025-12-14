import axios from "axios";
import ClearSession from "./ClearSession";

// export const BASEURL = "https://api.bhadaapp.com";
export const BASEURL = "https://api.bhadaapp.com";

const apiBaseUrl = `${BASEURL}/api/`;

const APIUserAdmin = `${apiBaseUrl}auth/`;

export const ApiUrl = {
  //Auth
  login: `${APIUserAdmin}login/employee`,
  resetPassword: `${APIUserAdmin}reset/password/employee`,
  forgotPassword: `${APIUserAdmin}forgot/password/employee`,
  resendOtp: `${APIUserAdmin}resend/otp/employee`,
  updatePassword: `${APIUserAdmin}update/password/employee`,
  verifyAccount: `${APIUserAdmin}verify/account`,
  getDetails: `${APIUserAdmin}get/employee`,
  delete: `${APIUserAdmin}delete`,

  //User
  userRegister: `${APIUserAdmin}create/user`,
  deleteRegister: `${APIUserAdmin}delete`,
  vendorRegister: `${APIUserAdmin}create/vendor`,
  adminCreate: `${APIUserAdmin}create/admin`,
  subAdminCreate: `${APIUserAdmin}create/sub-admin`,

  //vendor resend otp
  vendorResendOtp: `${APIUserAdmin}resend/otp`,

  // vendor
  verifyVendor: `${APIUserAdmin}verified/account`,

  // update profile ==========
  getUserDetails: `${APIUserAdmin}get/all/user`,
  getAllDetails: `${APIUserAdmin}get/all/user`,

  // payment management
  getDetailsById: `${APIUserAdmin}details/byId`,
  createPayment: `${apiBaseUrl}create/payment`,
  getAllPayment: `${apiBaseUrl}get/all/payment/history`,
  getAllPayment: `${apiBaseUrl}get/all/payment/history`,
  getVendorPayment: `${apiBaseUrl}get/all/payment/history/vendor`,
  getAdvancePayment: `${apiBaseUrl}get/advance`,
  updatePaymentStatus: `${apiBaseUrl}update/status`,
  updatePaymentBalanceStatus: `${apiBaseUrl}update/status/take/balance`,

  receivePayment: `${apiBaseUrl}create/payment/history`,
  vendorPayPayment: `${apiBaseUrl}create/payment/history/vendor`,

  // Feedback
  getallfeedback: `${apiBaseUrl}all/feedback`,

  // Quotation
  // getallQuotation: `${apiBaseUrl}all-quotation`,
  updateQuotationsAmount: `${apiBaseUrl}update/quote`,
  getallQuotation: `${apiBaseUrl}all/quotation`,
  updateStatus: `${APIUserAdmin}update/status`,
  updateQuoteStatus: `${apiBaseUrl}update/status/quote`,

  // invoice
  getDownloadInvoice: `${apiBaseUrl}generate/invoice`,

  //bid review
  getBidReviewBYid: `${apiBaseUrl}bid/byId`,

  // truck
  getAllTruck: `${apiBaseUrl}all/truck`,
  updateTruck: `${apiBaseUrl}update/status/truck`,
  deleteTruck: `${apiBaseUrl}delete/truck`,

  //
  updateLrStatus: `${apiBaseUrl}update/approval/status`,
  updatePod: `${apiBaseUrl}update/POD`,
  downloadLR: `${apiBaseUrl}generate/memo/invoice`,
  downloadPOD: `${apiBaseUrl}generate/client/invoice`,

  // update Permission
  updateRolePermission: `${APIUserAdmin}update/role`,

  //
  createQuery: `${apiBaseUrl}create/query`,
  getAllQuery: `${apiBaseUrl}getall/query`,

  // Report
  getAllReport: `${apiBaseUrl}get/report`,
  CreateReport: `${apiBaseUrl}create/report`,

  // Admin
  BranchCreate: `${apiBaseUrl}create/branch`,
  getAllBranch: `${apiBaseUrl}get/branch`,
  updateBranch: `${apiBaseUrl}update/branch`,
  deleteBranch: `${apiBaseUrl}delete/branch`,

  // update profile ==========
  getUserDetails: `${APIUserAdmin}get/all/user`,
  getAllDetails: `${APIUserAdmin}get/all/user`,

  // Feedback
  getAllFeedback: `${apiBaseUrl}all/feedback`,

  //Employee
  employeeRegister: `${APIUserAdmin}create/employee`,
  getEmployee: `${APIUserAdmin}get/all/employee`,
  editEmployee: `${APIUserAdmin}update/employees`,
  deleteEmployee: `${APIUserAdmin}delete/employee`,

  // Master
  getPlateFormFee: `${apiBaseUrl}get/platform/fee`,
  UpdatePlateFormFee: `${apiBaseUrl}update/platform/fee`,
  MaterialCategory: `${apiBaseUrl}create/category`,
  MaterialCategoryWeight: `${apiBaseUrl}create/material/Weight`,
  MaterialCategoryLength: `${apiBaseUrl}create/truk/length`,
  getAllMaterial: `${apiBaseUrl}get/Material/category`,
  getAllWeight: `${apiBaseUrl}get/Material/weight`,
  deleteCategory: `${apiBaseUrl}delete/category`,
  getAllLength: `${apiBaseUrl}get/truck/length`,

  // Roles
  createRole: `${apiBaseUrl}create/role`,
  getAllRoles: `${apiBaseUrl}get/all/role`,
  updateRoles: `${apiBaseUrl}update/role`,
  deleteRoles: `${apiBaseUrl}delete/role/`,

  //Update Loading Charges
  updateLoadingCharge: `${apiBaseUrl}update/LR`,
  updateBudget: `${apiBaseUrl}update/budget`,
};


export const APIRequest = async (
  config = {},
  onSuccess,
  onError,
  noAuth = null
) => {
  const token = JSON.parse(sessionStorage?.getItem("data"));
  console.log("token is coming", token);
  console.timeEnd("Send OTP API");

  try {
    let data = {};
    if (token && noAuth == null) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        signal: config.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
    } else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        signal: config.signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      };
    }
    // console.log("ashgsga", data);
    axios(data)
      .then((res) => {
        console.log(res, "api----@@@@@@@@@@@@@@@");
        if (!res?.data?.error) {
          onSuccess(res?.data);
        } else {
          if (res?.data?.message === "Token expired please login again.") {
            ClearSession();
            window.location.reload();
          }
          onError(res?.data ? res.data : res);
        }
      })
      .catch((err) => {
        console.log(err, "catch--");
        if (err?.response?.data?.message === "message.") {
          ClearSession();
          window.location.reload();
        }
        onError(err?.response?.data ? err?.response.data : err?.response);
      });
  } catch (error) {
    console.log("error", error);
  }
};

export const APIRequestWithFile = async (config = {}, onSuccess, onError) => {
  const token = JSON.parse(sessionStorage?.getItem("data"));
  console.log("token is coming", token);

  try {
    let data;
    if (token) {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      };
    } else {
      data = {
        method: config.method,
        url: config.url,
        data: config.body,
        headers: {
          Accept: "multipart/form-data",
          "Content-Type": "multipart/form-data",
        },
      };
    }

    console.log("apiRequestwithFileConfig", data);
    axios(data)
      .then((res) => {
        if (res.status == 200 || res.status == 201) {
          console.log(res.data);
          onSuccess(res.data);
        }
      })
      .catch((err) => {
        onError(err?.response);
      });
  } catch (error) {
    console.log(error);
  }
};
