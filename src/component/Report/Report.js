import React, { useState } from "react";
import ClientTable from './ClientTable';
import VendorTable from './VendorTable';
import ClientTDSTable from './ClientTDSTable';
import VendorTDSTable from "./VendorTDSTable";
import BreadCrumb from "../Breadcrumb/index";
import TitleChanger from "../../TitleChanger/TitleChanger";

const Report = () => {
  const [activeTab, setActiveTab] = useState("client");

  const renderTable = () => {
    switch (activeTab) {
      case "client":
        return <ClientTable />;
      case "vendor":
        return <VendorTable />;
      case "vendorTds":
        return <VendorTDSTable />;
      case "clientTds":
        return <ClientTDSTable />;
      default:
        return null;
    }
  };

  return (
    <div className="px-4 md:px-8 py-6">
      <TitleChanger title="Report" />
      <BreadCrumb pageTitle="Report" />

      <div className="Usercreation_butt1">
        <button
          className={`report_butt ${activeTab === "client" ? "active" : ""}`}
          onClick={() => setActiveTab("client")}
        >
          Client Report
        </button>
        <button
          className={`report_butt ${activeTab === "vendor" ? "active" : ""}`}
          onClick={() => setActiveTab("vendor")}
        >
          Vendor Report
        </button>

        <button
          className={`report_butt ${activeTab === "clientTds" ? "active" : ""}`}
          onClick={() => setActiveTab("clientTds")}
        >
          Client TDS Report
        </button>
        <button
          className={`report_butt ${activeTab === "vendorTds" ? "active" : ""}`}
          onClick={() => setActiveTab("vendorTds")}
        >
          Vendor TDS Report
        </button>
      </div>

      {renderTable()}
    </div>
  );
};

export default Report;

// import React, { useEffect, useState } from "react";
// import * as XLSX from "xlsx";
// import Model from "../Modal/Modal";
// import Modal from "@mui/material/Modal";
// import Box from "@mui/material/Box";
// import { RxCross1 } from "react-icons/rx";
// import TitleChanger from "../../TitleChanger/TitleChanger";
// import BreadCrumb from "../Breadcrumb/index";
// import axios from "axios";
// import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
// import { toast } from "react-toastify";

// const style1 = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: "70%",
//   height: "88%",
//   backgroundColor: "background.paper",
//   border: "none",
//   outline: "none",
//   borderRadius: "10px",
//   boxShadow: 24,
//   p: 4,
// };
// const style3 = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: 360,
//   height: 364,
//   backgroundColor: "background.paper",
//   border: "none",
//   outline: "none",
//   borderRadius: "10px",
//   boxShadow: 24,
//   p: 4,
// };

// const Report = () => {

//   const [open1, setOpen1] = useState(false);
//   const [excelData, setExcelData] = useState([]);



//   const handleClose1 = () => {
//     setOpen1(false);
//     setExcelData([]);
//   };




//   const [data, setData] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedData, setSelectedData] = useState('');

//   const [totalPages, setTotalPages] = useState(1);
//   const limit = 10;

//   const [uploadSuccess, setUploadSuccess] = useState(false)
//   const [filter, setFilter] = useState(''); // Default filter
//   const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
//   const [matrices, setMatrices] = useState("");

//   const [shouldFetchReport, setShouldFetchReport] = useState(false);


//   const [formData, setFormData] = useState({
//     reportName: '',
//     metrics: '',
//     subMetrics: '',
//     file: null,
//     name: '',
//   });


//   const handleReset = () => {
//     setFormData({
//       reportName: '',
//       metrics: '',
//       subMetrics: '',
//       file: null,
//       name: '',
//     });
//     setCurrentPage(1);
//     setFilter(""); // Default filter on reset
//     setDateRange({ startDate: null, endDate: null });
//     setMatrices("");
//     setShouldFetchReport(true);  // Trigger data fetch intentionally
//   };

//   const handleInputChanges = (e) => {
//     const { name, value } = e.target;
//     setFormData(prevState => ({ ...prevState, [name]: value }));
//   };

//   const getReportHandler = () => {
//     const config = {
//       url: ApiUrl.getAllReport,
//       method: 'post',
//       body: {
//         "limit": limit,
//         "page": currentPage,
//         "filter": filter,
//         "startDate": dateRange.startDate || null,
//         "endDate": dateRange.endDate || null,
//         "metrics": matrices || null // Use formData.metrics for filtering
//       }
//     };

//     APIRequest(
//       config,
//       (res) => {
//         if (!res.error) {
//           // console.log("getReportHandler", res.data);
//           const total = res.count;
//           setTotalPages(Math.ceil(total / limit));
//           setData(res.data);
//         }
//       },
//       (error) => {
//         console.error("Error fetching reports:", error);
//       }
//     );
//   };

//   const handlePageChange = (newPage) => {
//     setCurrentPage(newPage);
//     setShouldFetchReport(true);  // Trigger API fetch on page change
//   };


//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData({
//         ...formData,
//         file: file,
//         name: file.name,
//       });

//       setUploadSuccess(true);
//     }

//   };

//   const handleDownload = (selectedFile) => {
//     const { reportName, filePdf } = selectedFile;

//     const link = document.createElement('a');
//     link.href = filePdf;
//     link.setAttribute('download', reportName || 'downloaded-file');
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const handleDateFilter = (filterOption) => {
//     setFilter(filterOption);

//     const currentDate = new Date();
//     let startDate, endDate;

//     if (filterOption === 'thisWeek') {
//       const firstDayOfWeek = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay()));
//       const lastDayOfWeek = new Date(firstDayOfWeek);
//       lastDayOfWeek.setDate(firstDayOfWeek.getDate() + 6);
//       startDate = firstDayOfWeek.toISOString();
//       endDate = lastDayOfWeek.toISOString();
//     } else if (filterOption === 'thisMonth') {
//       startDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString();
//       endDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).toISOString();
//     } else {
//       startDate = undefined;
//       endDate = undefined;
//     }

//     setDateRange({ startDate, endDate });
//     setShouldFetchReport(true);  // Only fetch data when filter is changed intentionally
//   };


//   const handleMetricChange = (selectedMetric) => {
//     setMatrices(selectedMetric); // Update selected metric

//   };


//   useEffect(() => {
//     getReportHandler();
//   }, [currentPage, filter, dateRange, matrices, shouldFetchReport]);


  // return (

//     <div class="Report">
//       <TitleChanger title="Reports" />
//       <BreadCrumb pageTitle="Reports" />


//       <div>
//         <hr />
//         <div className="Main_reportloader">
//           <div className="main_report">
//             <div className="Report_loader"></div>
//             <div className="graph_loader">
//               <div className="color_report">
//                 <div className="color1"></div>
//                 <div>Total Revenue</div>
//               </div>
//               <div className="Report_Rupees">
//                 <i class="fa-solid fa-indian-rupee-sign"></i>12,20,000
//               </div>
//             </div>
//             <div className="graph_loader">
//               <div className="color_report">
//                 <div className="color2"></div>
//                 <div>Cost</div>
//               </div>
//               <div className="Report_Rupees">
//                 <i class="fa-solid fa-indian-rupee-sign"></i>2,20,000
//               </div>
//             </div>
//             <div className="graph_loader">
//               <div className="color_report">
//                 <div className="color3"></div>
//                 <div>Profit</div>
//               </div>
//               <div className="Report_Rupees">
//                 <i class="fa-solid fa-indian-rupee-sign"></i>4,20,000
//               </div>
//             </div>
//           </div>
//           <div class="container1">
//             <div class="line"></div>
//           </div>
//           <div className="main_report">
//             <div className="Report_loader"></div>
//             <div className="graph_loader">
//               <div className="color_report">
//                 <div>Total Revenue</div>
//               </div>
//               <div className="Report_Rupees">15%</div>
//             </div>
//           </div>
//           <div class="container1">
//             <div class="line"></div>
//           </div>
//           <div className="main_report">
//             <div className="Report_loader"></div>
//             <div className="color1"></div>
//             <div className="graph_loader">
//               <div className="color_report">
//                 <div>Pending Payments</div>
//               </div>
//               <div className="Report_Rupees">
//                 <i class="fa-solid fa-indian-rupee-sign"></i>12,20,000
//               </div>
//             </div>
//           </div>
//         </div>
//         <hr />
//         <div class="table1">
//           <div className="report_heading">
//             <h4>Reports</h4>
//             <div >
//               {/* <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}> */}
//               <div className="UserCreation_search" >
//                 <input
//                   style={{ width: "200px" }}
//                   type="text"
//                   name="Report"
//                   // value={searchQuery?.truckNumber}
//                   // onChange={handleSearchChange}
//                   placeholder="Search Report"
//                 />
//               </div>
//               {/* <div className="UserCreation_search">
//                         <input
//                             type="text"
//                             name="driverNumber"
//                             value={searchQuery?.driverNumber}
//                             onChange={handleSearchChange}
//                             placeholder="Search driverNumber"
//                         />
//                     </div> */}
//             </div>
//           </div>
//           <div className="table_info">
//             <table>
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   <th style={{ width: "500px" }}>Report Name</th>
//                   <th>Matrices</th>
//                   <th>Actions </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {data.length > 0 ? (
//                   data.map((report, index) => (
//                     <tr key={report._id}>
//                       <td>{(currentPage - 1) * limit + index + 1}.</td>
//                       <td style={{ width: "500px" }}>{report?.reportName}</td>
//                       <td>{report?.metrics}</td>
//                       <td>
//                         <div className="table2_fullbtn">
//                           <button onClick={() => handleDownload(report)}>
//                             Download <i className="fa-solid fa-download"></i>
//                           </button>
//                           {/* <button onClick={() => handleOpen1(report)} className="table2_Button">
//                             View <i className="fa-regular fa-eye"></i>
//                           </button> */}
//                         </div>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="4">No reports available or data loading failed.</td>
//                   </tr>
//                 )}
//               </tbody>

//             </table>
//             <div className="pagination">
//               <button
//                 onClick={() => handlePageChange(currentPage - 1)}
//                 disabled={currentPage === 1}
//               >
//                 Previous
//               </button>
//               <span>
//                 Page {currentPage} of {totalPages}
//               </span>
//               <button
//                 onClick={() => handlePageChange(currentPage + 1)}
//                 disabled={currentPage === totalPages}
//               >
//                 Next
//               </button>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
  // )
// };

// export default Report;
