
import { MdFormatListBulleted } from "react-icons/md";
import { CgListTree } from "react-icons/cg";
import { FaListAlt } from "react-icons/fa";
import { MdControlPoint } from "react-icons/md";
import { VscPreview } from "react-icons/vsc";
import { IoReceipt } from "react-icons/io5";
import { FaHistory } from "react-icons/fa";
import { MdOutlinePayments } from "react-icons/md";
import { MdAccountBalanceWallet } from "react-icons/md";
import { FaTruckMoving } from "react-icons/fa";
import { SiAwssecretsmanager } from "react-icons/si";
import { RiPieChartFill } from "react-icons/ri";
import { MdOutlineDashboard } from "react-icons/md";
import { TbReportSearch } from "react-icons/tb";
import { TbUserSquareRounded } from "react-icons/tb";
import { FiUserPlus } from "react-icons/fi";
import { RiFolderUserLine } from "react-icons/ri";
import { LuFileBadge } from "react-icons/lu";
import { TbTruckDelivery } from "react-icons/tb";
import { MdOutlineTravelExplore } from "react-icons/md";
import { VscFeedback } from "react-icons/vsc";



const Userdata = JSON.parse(sessionStorage.getItem("roleDetails"));

console.log('3456789', Userdata);
console.log(Userdata?.roleDetails?.truckManagement);


const {
  AccessController,
  overView,
  reports,
  userOverView,
  userCreation,
  branchCreation,
  employeeManagement,
  bidSubmission,
  truckManagement,
  paymentHistory,
  master,
  createQuery,
  bidReview,
  LoadReceipt,
  ProofOfDelivery,
  shipmentTracking,
  customerFeedback,
} = Userdata?.roleDetails;

// console.log('createQuery', createQuery)

// let AdminService;
// if (role === "superAdmin") {
//   AdminService = true;
// } else {
//   AdminService = false;
// }

const SideBarRoute = [
  {
    path: "/app/overview",
    img: (
      <MdOutlineDashboard size={18} />
    ),
    name: "Overview",
    heading: "",
    service: overView,
  },
  {
    path: "/app/reports",
    img: (
      <TbReportSearch size={18} />
    ),
    name: "Reports",
    heading: "",
    service: reports,
  },
  {
    path: "/app/user-overview",
    img: (
      <TbUserSquareRounded size={18} />
    ),
    name: "User Overview",
    heading: "User Management",
    service: userOverView,
  },
  {
    img: (
      <FaHistory size={18} />
    ),
    name: "Payment Management",
    heading: "Payment Management",
    toggleArrowButton: true,
    submenu: [
      {
        path: "/app/advance-payment",
        img: (
          <MdOutlinePayments size={18} />
        ),
        name: "Advance Payment",
      },
      {
        path: "/app/balance-payment",
        img: (
          <MdAccountBalanceWallet size={18} />
        ),
        name: "Remaining Payment",
      },
      {
        path: "/app/payment-list",
        img: (
          <FaListAlt size={18} />
        ),
        name: "Payment History",

        heading: "Payment History",
        toggleArrowButton: true,
        submenu: [
          {
            path: "/app/client-payment-history",
            img: (
              <MdOutlinePayments size={18} />
            ),
            name: "Client History",
          },
          {
            path: "/app/vendor-payment-history",
            img: (
              <MdOutlinePayments size={18} />
            ),
            name: "Vendor History",
          }]
      },
    ],
    service: paymentHistory,
  },
  {
    path: "/app/user-creation",
    img: (
      <FiUserPlus size={18} />
    ),
    name: "User Creation",
    heading: "",
    service: userCreation,
  },
  {
    path: "/app/branch-creation",
    img: (
      <CgListTree size={18} />
    ),
    name: "Branch Creation",
    heading: "",
    service: branchCreation,
  },
  {
    path: "/app/employee-management",
    img: (
      <RiFolderUserLine size={18} />
    ),
    name: "Employee Management",
    heading: "",
    service: employeeManagement,
  },
  {
    path: "/app/truck-management",
    img: (
      <FaTruckMoving size={18} />
    ),
    name: "Truck Management",
    heading: "",
    service: truckManagement,
  },
  {
    path: "/app/create-query",
    img: (
      <MdFormatListBulleted size={18} />
    ),
    name: "Create Query",
    heading: "Bid Management",
    service: createQuery,
  },
  {
    path: "/app/all-query",
    img: (
      <LuFileBadge size={18} />
    ),
    name: "All Query",
    heading: "",
    service: bidSubmission,
  },
  {
    path: "/app/l-r",
    img: (
      <IoReceipt size={18} />
    ),
    name: "Load Receipt (LR)",
    heading: "",
    service: LoadReceipt,
  },
  {
    path: "/app/p-o-d",
    img: (
      <TbTruckDelivery size={18} />
    ),
    name: "Proof OF delivery (POD) ",
    heading: "",
    service: ProofOfDelivery,
  },
  {
    path: "/app/complete-trip",
    img: (
      <RiPieChartFill size={18} />
    ),
    name: "Complete Trips",
    heading: "",
    service: reports,
  },

  {
    path: "/app/shipment-tracking",
    img: (
      <MdOutlineTravelExplore size={18} />
    ),
    name: "Shipment Tracking",
    heading: "Dispatch and Routing",
    service: shipmentTracking,
  },
  {
    path: "/app/bid-review",
    img: (
      <VscPreview size={18} />
    ),
    name: "Bid Review",
    heading: "Feedback",
    service: bidReview,
  },
  {
    path: "/app/customer-feedback",
    img: (
      <VscFeedback size={18} />
    ),
    name: "Customer Feedback",
    heading: "",
    service: customerFeedback,
  },
  {
    path: "/app/access-control",
    img: (
      <SiAwssecretsmanager size={18} />
    ),
    name: "Access Control",
    heading: "Access Control",
    service: AccessController,
  },
  {
    path: "/app/master",
    img: (
      <MdControlPoint size={18} />
    ),
    name: "Master",
    heading: "",
    service: master,
  },
].filter((route) => route?.service === true);

export default SideBarRoute;
