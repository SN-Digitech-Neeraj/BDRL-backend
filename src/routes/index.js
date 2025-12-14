
import { Children, lazy } from "react";

// Import components using lazy loading
const Overview = lazy(() => import("../component/OverView/OverView"));
const Report = lazy(() => import("../component/Report/Report"));
const UserOverview = lazy(() =>
  import("../component/UserOverview/UserOverview")
);
const TruckManagement = lazy(() =>
  import("../component/TruckMangement/TruckManagement")
);
const UserCreation = lazy(() =>
  import("../component/UserCreation/UserCreation")
);
const EmployeeManagement = lazy(() =>
  import("../component/EmployeeManagement/EmployeeManagement")
);
const BidSubmissions = lazy(() =>
  import("../component/BidSubmission/BidSubmission")
);
const BidReview = lazy(() => import("../component/BidReview/BidReview"));
const ShippmentTracking = lazy(() =>
  import("../component/ShippmentTracking/ShippmentTracking")
);
const CustomerFeedback = lazy(() =>
  import("../component/CustomerFeedback/CustomerFeedback")
);
const Branch = lazy(() => import("../component/Branch/Branch"));
const Setting = lazy(() => import("../component/Setting/Setting"));
const CreateQuery = lazy(() => import("../component/CreateQuery/CreateQuery"));
const LoadReceipts = lazy(() => import("../component/LoadReceipt/LoadReceipt"));
const ProofOfDelivey = lazy(() => import("../component/ProofOfDelivery/ProofOfDelivery"));
// const PaymentList = lazy(() => import("../component/PaymentManagement/PaymentList"));
const ClientPaymentHistory = lazy(() => import("../component//PaymentManagement/ClientPaymentHistory"));
const VendorPaymentHistory = lazy(() => import("../component/PaymentManagement/VendorPaymentHistory"));
const AdvancePayment = lazy(() => import("../component/PaymentManagement/AdvancePayment"));
const BalancePayment = lazy(() => import("../component/PaymentManagement/BalancePayment"));
const Master = lazy(() => import("../component/Master/Master"));
const AccessControl = lazy(() => import("../component/AccessControl/AccessControl"));
const CompleteTrip = lazy(() => import("../component/CompleteTrip/CompleteTrip"));



const Userdata = JSON.parse(sessionStorage.getItem("roleDetails"));

// console.log('3456789', Userdata);

const { AccessController, overView, reports, userOverView, userCreation, branchCreation,
  employeeManagement, bidSubmission, truckManagement, paymentHistory, master,
  createQuery, bidReview, LoadReceipt, ProofOfDelivery, shipmentTracking,
  customerFeedback } = Userdata?.roleDetails;



// let AdminService;
// if (role === "superAdmin") {
//   AdminService = true;
// } else {
//   AdminService = false;
// }


const routes = [
  {
    path: "/overview", // the url
    component: Overview, // view rendered
    navbarText: "Dashboard Overview",
    service: overView,
  },
  {
    path: "/reports", // the url
    component: Report,
    navbarText: "Reports",
    service: reports,
  },
  {
    path: "/complete-trip", // the url
    component: CompleteTrip,
    navbarText: "Complete trip",
    service: true,
  },
  {
    path: "/user-overview", // the url
    component: UserOverview, // view rendered
    navbarText: "User Overview",
    service: userOverView,
  },
  {
    path: "/advance-payment", // the url
    component: AdvancePayment, // view rendered
    navbarText: "AdvancePayment",
    service: paymentHistory,
  },
  {
    path: "/balance-payment", // the url
    component: BalancePayment, // view rendered
    navbarText: "BalancePayment",
    service: paymentHistory,
  },
  {
    path: "/client-payment-history", // the url
    component: ClientPaymentHistory, // view rendered
    navbarText: "client-payment-history",
    service: paymentHistory,
  },
  {
    path: "/vendor-payment-history", // the url
    component: VendorPaymentHistory, // view rendered
    navbarText: "vendor-payment-history",
    service: paymentHistory,
  },
  {
    path: "/user-creation", // the url
    component: UserCreation, // view rendered
    navbarText: "User Creation",
    service: userCreation,
  },
  {
    path: "/branch-creation",
    component: Branch,
    navbarText: "Branch",
    service: branchCreation,
  },
  {
    path: "/l-r",
    component: LoadReceipts,
    navbarText: "Load Receipt",
    service: LoadReceipt,
  },
  {
    path: "/p-o-d",
    component: ProofOfDelivey,
    navbarText: "Proof OF Delivery",
    service: ProofOfDelivery,
  },
  {
    path: "/employee-management",
    component: EmployeeManagement,
    navbarText: "Employee Management",
    service: employeeManagement,
  },
  {
    path: "/create-query",
    component: CreateQuery,
    navbarText: "Create Query",
    service: createQuery,
  },
  {
    path: "/all-query",
    component: BidSubmissions,
    navbarText: "Bid Submission",
    service: bidSubmission,
  },
  {
    path: "/master",
    component: Master,
    navbarText: "master",
    service: master,
  },
  {
    path: "/bid-review",
    component: BidReview,
    navbarText: "Bid Review",
    service: bidReview,
  },
  {
    path: "/shipment-tracking",
    component: ShippmentTracking,
    navbarText: "Shipment Tracking",
    service: shipmentTracking,
  },
  {
    path: "/customer-feedback",
    component: CustomerFeedback,
    navbarText: "Customer Feedback",
    service: customerFeedback,
  },
  {
    path: "/setting",
    component: Setting,
    navbarText: "setting",
    service: true,
  },
  {
    path: "/truck-management",
    component: TruckManagement,
    navbarText: "truck-management",
    // service: customerFeedback,
    service: truckManagement
  },
  {
    path: "/access-control",
    component: AccessControl,
    navbarText: "Access Control",
    service: AccessController,
  },
].filter((route) => route?.service === true);

export default routes;
