
import React, { useCallback, useEffect, useState } from "react";
import {
  Modal,
  Backdrop,
  Typography,
  Button,
  appBarClasses,
} from "@mui/material";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
import { format, subDays } from "date-fns";
import Model from "../Modal/Modal";
import TitleChanger from "../../TitleChanger/TitleChanger";
import { RiTimelineView } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { MdOutlineDownloadDone } from "react-icons/md";
import { MdNotInterested } from "react-icons/md";
import { FaDownload } from "react-icons/fa6";
import { jsPDF } from "jspdf";
import { toast } from "react-toastify";
import { APIRequestWithFile, APIRequest, ApiUrl } from "../../utils/api";
import axios from "axios";
import * as JSZip from "jszip";
import { saveAs } from "file-saver";

import {
  Dialog, DialogTitle, DialogContent, DialogActions,TextField
} from "@mui/material";


const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 540,
  backgroundColor: "background.paper",
  boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
  p: 4,
  border: "none !important",
  outline: "none",
  overflow: "auto",
  scrollbarWidth: "none",
  zIndex: "1100",
  height: "90%",
};

const style1 = {
  ...style,
  width: 360,
  height: 364,
  boxShadow: 24,
  p: 4,
};

const style2 = {
  ...style1,
  width: "60%",
  height: "90%",
  display: "flex",
  flexDirection: "column",
  borderRadius: "12px",
  overflowY: "auto",
  maxHeight: "90vh",
};
const style3 = {
  ...style,
  width: "30%",
  height: "30%",
  zIndex: "1100",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};

const dateOptions = [
  "Filter",
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last 15 Days",
  "Custom Range",
];

const ClientCreation = () => {

  const [openFolderModal, setOpenFolderModal] = useState(false);
  const [folderNameInput, setFolderNameInput] = useState("");
  const [pendingDownload, setPendingDownload] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [searchQuery, setSearchQuery] = useState({
    searchEmail: "",
    searchNumber: "",
  });

  const [isFiltering, setIsFiltering] = useState(false);
  const [selectedRange, setSelectedRange] = useState("Filter");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [dateRange, setDateRange] = useState({
    today: false,
    yesterday: false,
    last7days: false,
    last15days: false,
  });

  const [imagePrevAdharClient, setImagePrevAdharClient] = useState(null);
  const [imagePrevPanClient, setImagePrevPanClient] = useState(null);
  const [imagePrevGstnClient, setImagePrevGstnClient] = useState(null);

  const [tdDataClient, setTdDataClient] = useState([]);
  const [approvedClients, setApprovedClients] = useState([]);
  const [rejectedClients, setRejectedClients] = useState([]);
  const [openView, setIsOpenView] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => {
    setOpen2(true);
    setOpen(false);
    setTimeout(() => {
      handleClose2();
    }, 2000);
  };
  const handleClose2 = () => setOpen2(false);

  const [deleteID, setDeleteID] = useState("");
  const [open3, setOpen3] = useState(false);
  const handleOpen3 = (id) => {
    setOpen3(true);
    setDeleteID(id);
  };
  const handleClose3 = () => {
    setOpen3(false);
    setDeleteID("");
  };

  const [abortController, setAbortController] = useState(null);
  const [inputValueClient, setInputValueClient] = useState({
    email: "",
    firstName: "",
    lastName: "",
    companyName: "",
    companyAddress: "",
    mobileNo: "",
    password: "123456",
    companyType: "",
    adharaCard: null,
    gstPdf: null,
    panCardPdf: null,
  });

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
    setIsFiltering(true);
    setCurrentPage(1);
  };


  const handleOpenView = (e, client) => {
    e.preventDefault();
    setIsLoading(true);
    if (!client) {
      setIsLoading(false);
      toast.error("Something went wrong");
    } else {
      setSelectedClient(client);
      setIsOpenView(true);
      setIsLoading(false);
    }
  };

const handleCloseView = () => {
    setIsOpenView(false);
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];

    if (file) {
      const fileType = file.type;
      const allowedTypes = ["image/jpeg", "image/png"];

      // Validate file type
      if (!allowedTypes.includes(fileType)) {
        alert("Only JPG and PNG images are allowed!");
        return;
      }

      const fileURL = URL.createObjectURL(file);

      // Assign the correct preview state based on file type
      if (type === "aadhaar") {
        setInputValueClient((prev) => ({
          ...prev,
          adharaCard: file,
        }));
        // setAadhaarImage(file);
        setImagePrevAdharClient(fileURL);
      } else if (type === "pan") {
        setInputValueClient((prev) => ({
          ...prev,
          panCardPdf: file,
        }));
        // setPanImage(file);
        setImagePrevPanClient(fileURL);
      } else if (type === "gst") {
        setInputValueClient((prev) => ({
          ...prev,
          gstPdf: file,
        }));
        // setGstImage(file);
        setImagePrevGstnClient(fileURL);
      }
    }
  };

  const handleReset = () => {
    setInputValueClient({
      firstName:"",
      lastName:"",
      companyName: "",
      companyAddress: "",
      email: "",
      mobileNo: "",
      companyType: ""
    });
    setImagePrevAdharClient(null);
    setImagePrevPanClient(null);
    setImagePrevGstnClient(null);
  };

  const handleChangeClient = (e) => {
    const { name, value, contact } = e.target;

    if (contact === "mobileNo") {
      if (/^\d{0,10}$/.test(value)) {
        setInputValueClient({ ...inputValueClient, [contact]: value });
      }
    } else {
      setInputValueClient({ ...inputValueClient, [contact]: value });
    }

    setInputValueClient((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const ClientRegisterHandler = (e) => {
    setIsLoading(true);
    e.preventDefault();

    const formdata = new FormData();
    formdata.append("role", "user");
    formdata.append("firstName", inputValueClient.firstName);
    formdata.append("lastName", inputValueClient.lastName);
    formdata.append("email", inputValueClient.email);
    formdata.append("companyName", inputValueClient.companyName);
    formdata.append("companyAddress", inputValueClient.companyAddress);
    formdata.append("mobileNo", inputValueClient.mobileNo);
    formdata.append("adharaCard", inputValueClient.adharaCard);
    formdata.append("password", inputValueClient.password);
    formdata.append("gstPdf", inputValueClient.gstPdf);
    formdata.append("panCardPdf", inputValueClient.panCardPdf);
    formdata.append("companytype", inputValueClient.companyType);

    const config = {
      url: ApiUrl?.userRegister,
      method: "post",
      body: formdata,
    };

    APIRequestWithFile(
      config,
      (res) => {
        if (!res?.error) {
          toast.success(res?.message);
          setIsLoading(false);
          handlerClientDetails();
          handleReset();
          handleClose();
        } else {
          if (res?.message === "Email already exists!") {
            toast.error(
              "This email is already registered. Please use a different email."
            );
          } else {
            toast.error(
              res?.message || "Something went wrong12. Please try again."
            );
            toast.error(res?.message);
          }
          setIsLoading(false);
        }
      },
      (err) => {
        // Handle network or other errors
        setIsLoading(false);
        const errorMessage = err?.data?.message || err?.message || "Something went wrong.";
                
                if (errorMessage === "Email already exists!") {
                  toast.error("This email is already registered. Please use a different email.");
                } else {
                  toast.error(errorMessage);
                }
      }
    );
  };

  const [selectedValue, setSelectedValue] = useState("Pending");
  const [pendingClients, setPendingClients] = useState([]);
  const handlerClientDetails = useCallback(() => {
    if (abortController) {
      abortController.abort();
    }
    const newAbortController = new AbortController();
    setAbortController(newAbortController);
    setIsLoading(true);

    let queryParams = `role=user&status=${selectedValue}&page=${currentPage}&limit=${limit}`;
    console.log("Queryparams",queryParams);

    if (dateRange?.today) queryParams += `&today=${dateRange?.today}`;
    if (dateRange?.yesterday)
      queryParams += `&yesterday=${dateRange?.yesterday};`;
    if (dateRange?.last7days)
      queryParams += `& last7days=${dateRange?.last7days};`;
    if (dateRange?.last15days)
      queryParams += `& last15days=${dateRange?.last15days};`;

    if (fromDate) queryParams += `&startDate=${fromDate}`;
    if (toDate) queryParams += `&endDate=${toDate}`;
    if (searchQuery?.searchEmail)
      queryParams += `&email=${searchQuery?.searchEmail}`;
    if (searchQuery?.searchNumber)
      queryParams += `&contact=${searchQuery?.searchNumber}`;

    let config = {
      url: `${ApiUrl?.getAllDetails}?${queryParams}`,
      method: "GET",
      signal: newAbortController.signal,
    };
    APIRequest(
      config,
      (res) => {

        if (!res?.error && res?.data?.length > 0) {
          console.log("client data:",res.data);
          console.log("total number of clients:",res.count);
          console.log("number of pages:",Math.ceil(res.count /limit));
          
          setTotalPages(Math.ceil(res?.count / limit));
          //selected status comes from backend
          if (selectedValue === "Pending") {
            setTdDataClient(res.data);
            setPendingClients(res.data);
          } else if (selectedValue === "Approved") {
            setTdDataClient(res.data);
            setApprovedClients(res.data);
          } else if (selectedValue === "Rejected") {
            setTdDataClient(res.data);
            setRejectedClients(res.data);
          }
          // setTdDataClient(
          //   res?.data.filter((client) => client.status === "Approved")
          // );
          // setApprovedClients(
          //   res?.data.filter((client) => client.status === "Pending")
          // );
          // setRejectedClients(
          //   res?.data.filter((client) => client.status === "Rejected")
          // );
        } 
        else {
          setTdDataClient([]);
          setRejectedClients([]);
          setApprovedClients([]);
        }
        setIsLoading(false);
      },
      (error) => {
        if (axios.isCancel(error)) {
          console.log("Request canceled:", error.message);
        } else {
          setTdDataClient([]);
          setApprovedClients([]);
          setRejectedClients([]);
          setIsLoading(false);
          setError(error?.message);
          // toast.error(error?.message);
        }
      }
    );
  }, [currentPage, limit, dateRange, fromDate, toDate, searchQuery, selectedValue]);

useEffect(() => {
  handlerClientDetails();
}, [selectedValue, currentPage]);

useEffect(() => {
  console.log("Client Name:", tdDataClient);
}, [tdDataClient]);


  const handlerUpdateStatus = (clientId, newStatus) => {
    setIsLoading(true);
    const config = {
      url: ApiUrl?.updateStatus,
      method: "post",
      body: {
        userId: clientId,
        status: newStatus,
      },
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false);
          toast.success(res?.message);
          setTdDataClient((prevData) =>
            prevData.map((client) =>
              client._id === clientId
                ? { ...client, status: newStatus }
                : client
            )
          );
          handleCloseView();
          handlerClientDetails();
        }
      },
      (error) => {
        setIsLoading(false);
        toast.error(error?.message);
      }
    );
  };

  const DeleteItem = (_id) => {
    setIsLoading(true);
    let config = {
      url: `${ApiUrl?.deleteRegister}/${_id}`,
      method: "delete",
    };

    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setIsLoading(false);

          setTdDataClient((prevData) => {
            const updatedList = prevData.filter((client) => client._id !== _id);
          
            return updatedList;
          });
          // setTdDataClient(tdDataClient.filter((client) => client._id !== _id));

          toast.success(res?.message);
          handleClose3();
          handlerClientDetails();
        }
      },
      (err) => {
        setIsLoading(false);
        if (err?.error) {
          toast.error(err?.message);
        }
      }
    );
  };

  const registerClient = (e) => {
    e.preventDefault();

    if (!inputValueClient.firstName.trim()){
          toast.error("FirstName Name is required.");
          return;
        }
        if (!inputValueClient.lastName.trim()){
          toast.error("LastName is required.");
          return;
        }
        if (!inputValueClient.companyName.trim()){
          toast.error("Company Name is required.");
          return;
        }
        if (!inputValueClient.mobileNo || inputValueClient.mobileNo.length !== 10){
          toast.error("Client Phone No must be 10 digits.");
          return;
        }
        if (!inputValueClient.companyAddress){
          toast.error("Company Address Name is required.");
          return;
        }
        if (!inputValueClient.companyType){
          toast.error("Company Type is required.");
          return;
        }
        if (!inputValueClient.email){
          toast.error("Email is required.");
          return;
        }
    
        if (!imagePrevGstnClient){
          toast.error("GST PDF is required.");
          return;
        }
        if (!imagePrevAdharClient){
          toast.error("Aadhar is required.");
          return;
        }
        if (!imagePrevPanClient){
          toast.error("PAN is required.");
          return;
        }
    ClientRegisterHandler(e);
  };

  const handleCustomDateChange = (type, value) => {
    if (type === "from") {
      setFromDate(value);
    } else {
      setToDate(value);
    }

    if (fromDate && toDate && new Date(fromDate) > new Date(toDate)) {
      setError("Start date cannot be later than end date.");
    } else {
      setError("");
    }
  };



  const handleDownload = () => {
    if (
      !selectedClient?.uploadImg &&
      !selectedClient?.panCardPdf &&
      !selectedClient?.adharaCard
    ) {
      toast.error("No files to download.");
      return;
    }
  
    setOpenFolderModal(true);
    setPendingDownload(true);
  };
  
  
    const handleFolderSubmit = async () => {
    setOpenFolderModal(false);
    setShowLoader(true);
    setIsLoading(true);
  
    const folderName = folderNameInput.trim();
    if (!folderName) {
      toast.error("No folder name provided.");
      setIsLoading(false);
      return;
    }
  
    const fileUrls = [
      selectedClient?.adharaCard,
      selectedClient?.gstPdf,
      selectedClient?.panCardPdf,
    ].filter(Boolean);
  
    const zip = new JSZip();
    const fileNamesSet = new Set();
  
    try {
      const filePromises = fileUrls.map(async (fileUrl, index) => {
        try {
          const response = await fetch(fileUrl, { mode: "cors" });
  
          if (!response.ok) throw new Error(`Failed to fetch: ${fileUrl}`);
  
          const blob = await response.blob();
          if (!blob || blob.size === 0) return;
  
          let decodedUrl = decodeURIComponent(fileUrl);
          let fileName = decodedUrl.split("/").pop() || `file_${index}`;
  
          while (fileNamesSet.has(fileName)) {
            const ext = fileName.split(".").pop();
            const baseName = fileName.replace(`.${ext}`, "");
            fileName = `${baseName}_${index}.${ext}`;
          }
  
          fileNamesSet.add(fileName);
          zip.file(fileName, blob);
  
          await new Promise((res) => setTimeout(res, 200));
        } catch (err) {
        }
      });
  
      await Promise.all(filePromises);
      await new Promise((res) => setTimeout(res, 2000));
  
      const zipBlob = await zip.generateAsync({ type: "blob" });
      saveAs(zipBlob, `${folderName}.zip`);
      toast.success("Files have been downloaded as a ZIP file!");
    } catch (error) {
      toast.error("Failed to generate ZIP file.");
    } finally {
      setShowLoader(false);
      setIsLoading(false);
      setFolderNameInput("");
      setPendingDownload(false);
    }
  };

  const viewData = ["Pending", "Approved", "Rejected"];

  const [showCustomRange, setShowCustomRange] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setShowCustomRange(selectedRange === "Custom Range");
    setDateRange({
      today: selectedRange === "Today",
      yesterday: selectedRange === "Yesterday",
      last7days: selectedRange === "Last 7 Days",
      last15days: selectedRange === "Last 15 Days",
    });

    if (selectedRange !== "Custom Range") {
      setFromDate("");
      setToDate("");
    }
  }, [selectedRange]);

  useEffect(() => {
    handlerClientDetails();
  }, [selectedValue, currentPage]);

//    useEffect(() => {
// }, [tdDataClient]);


const [showLoader, setShowLoader] = useState(false);
  useEffect(() => {
    if (openView) {
      setShowLoader(true); 
      const timer = setTimeout(() => {
        setShowLoader(false); 
      }, 2000);

      return () => clearTimeout(timer); 
    }
  }, [openView]);


  return (
    <>
      <div className="Report">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div className="UserCreation_input" onClick={handleOpen}>
            <i class="fa-solid fa-plus"></i>
            <span>Create New Client</span>
          </div>
          <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}>
            <div className="UserCreation_search" style={{width:"200px"}}>
              <input
                type="text"
                name="searchEmail"
                value={searchQuery?.searchEmail}
                onChange={handleSearchChange}
                placeholder="Search by email" style={{width:"200px"}}
              />
            </div>
            <div className="UserCreation_search" style={{width:"220px"}}>
              <input
                type="text"
                name="searchNumber"
                value={searchQuery?.searchNumber}
                onChange={handleSearchChange}
                placeholder="Search by contact number" style={{width:"230px"}}
              />
            </div>
          </div>
        </div>

        <hr />
      </div>
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div className="Usercreation_butt1">
            {viewData?.map((value) => (
              <button
                className={`report_butt ${
                  value === selectedValue ? "active" : ""
                }`}
                onClick={() => setSelectedValue(value)}
              >
                {value}
              </button>
            ))}
          </div>

          <div className="filter-main">
            {showCustomRange && (
              <div className="custom-range-container">
                <label htmlFor="startDate">From:</label>
                <input
                  type="date"
                  id="startDate"
                  value={fromDate}
                  onChange={(e) =>
                    handleCustomDateChange("from", e.target.value)
                  }
                />
                <label htmlFor="endDate">To:</label>
                <input
                  type="date"
                  id="endDate"
                  value={toDate}
                  onChange={(e) => handleCustomDateChange("to", e.target.value)}
                />
              </div>
            )}

            <div className="dropdown-container">
              <select
                id="date-range-select"
                value={selectedRange}
                onChange={(e) => setSelectedRange(e.target?.value)}
              >
                {dateOptions.map((option, i) => (
                  <option key={option} value={i === 0 ? "" : option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {selectedValue === "Pending" ? (
          <>
            <div className="table_info">
              <table>
                <thead>
                  <tr>
                    <th>S No.</th>
                    <th>Client ID</th>
                    <th>Client Name</th>
                    <th>Company Name</th>
                    <th>Contact No.</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>View</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingClients.length > 0 ? (
                    pendingClients.map((client, index) => (
                      <tr key={client?._id}>
                        <td>{(currentPage - 1) * limit + index + 1}.</td>
                        <td>{client?._id}</td>
                        <td>{`${client?.firstName} ${client?.lastName}`}</td>
                        <td>{client?.companyName}</td>
                        <td>{client?.mobileNo}</td>
                        <td>{client?.email}</td>
                        <td>
                          <div className="actions">
                            <div>
                              {client?.status === "Approved"
                                ? "Approved"
                                : client?.status === "Rejected"
                                ? "Rejected"
                                : "Pending"}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="actions">
                            <div
                              className="view"
                              onClick={(e) => handleOpenView(e, client)}
                            >
                              <RiTimelineView />
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="actions">
                            <div
                              className="delete"
                              onClick={() => handleOpen3(client?._id)}
                            >
                              <MdDelete />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9">
                        {error ? (
                          <span>{error} </span>
                        ) : (
                          <span>No data found</span>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
          </>
        ) : selectedValue === "Approved" ? (
          <>
            <div className="table_info">
              <table>
                <thead>
                  <tr>
                    <th>S No.</th>
                    <th>Client ID</th>
                    <th>Client Name</th>
                    <th>Company Name</th>
                    <th>Contact No.</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>View</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {approvedClients.length > 0 ? (
                    approvedClients.map((client, index) => (
                      <tr key={client?._id}>
                        <td>{(currentPage - 1) * limit + index + 1}.</td>
                        <td>{client?.userId}</td>
                        <td>{`${client?.firstName} ${client?.lastName}`}</td>
                        {/* <td>{client.name} {client.lastName}</td> */}
                        <td>{client?.companyName}</td>
                        <td>{client?.mobileNo}</td>
                        <td>{client?.email}</td>
                        <td>
                          <div className="actions">
                            <div>
                              {client?.status === "Approved"
                                ? "Approved"
                                : client?.status === "Rejected"
                                ? "Rejected"
                                : "Pending"}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="actions">
                            <div
                              className="view"
                              onClick={(e) => handleOpenView(e, client)}
                            >
                              <RiTimelineView />
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="actions">
                            <div
                              className="delete"
                              onClick={() => handleOpen3(client?._id)}
                            >
                              <MdDelete />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9">
                        {error ? (
                          <span>{error} </span>
                        ) : (
                          <span>No data found</span>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="table_info">
              <table>
                <thead>
                  <tr>
                    <th>S No.</th>
                    <th>Client ID</th>
                    <th>Client Name</th>
                    <th>Company Name</th>
                    <th>Contact No.</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>View</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {rejectedClients.length > 0 ? (
                    rejectedClients.map((client, index) => (
                      <tr key={client?._id}>
                        <td>{(currentPage - 1) * limit + index + 1}.</td>
                        <td>{client?.userId}</td>
                        <td>{`${client?.firstName} ${client?.lastName}`}</td>
                        <td>{client?.companyName}</td>
                        <td>{client?.mobileNo}</td>
                        <td>{client?.email}</td>
                        <td>
                          <div className="actions">
                            <div>
                              {client?.status === "Approved"
                                ? "Approved"
                                : client?.status === "Rejected"
                                ? "Rejected"
                                : "Pending"}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="actions">
                            <div
                              className="view" 
                              onClick={(e) => handleOpenView(e, client)}
                            >
                              <RiTimelineView />
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="actions">
                            <div
                              className="delete"
                              onClick={() => handleOpen3(client?._id)}
                            >
                              <MdDelete />
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9">
                        {error ? (
                          <span>{error} </span>
                        ) : (
                          <span>No data found</span>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Register client */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <form onSubmit={registerClient}>
            <div className="main-client">
              {/* <div> */}
              <div className="subclient1">
                <h2>Create New Client</h2>
                <strong onClick={handleClose}>
                  <RxCross1 />
                </strong>
              </div>

              <div className="subclient2">
                <div className="subclient21">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={inputValueClient?.firstName}
                    onChange={handleChangeClient}
                    placeholder="Enter First Name"
                  />
                </div>
                <div className="subclient21">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={inputValueClient?.lastName}
                    onChange={handleChangeClient}
                    placeholder="Enter Last Name"
                  />
                </div>
                <div className="subclient21">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={inputValueClient?.companyName}
                    onChange={handleChangeClient}
                    placeholder="Enter Company Name"
                  />
                </div>
                <div className="subclient21">
                  <label>Company Address</label>
                  <input
                    type="text"
                    name="companyAddress"
                    value={inputValueClient?.companyAddress}
                    onChange={handleChangeClient}
                    placeholder="Enter Company Adress"
                  />
                </div>
                <div className="subclient21">
                  <label>Contact No. </label>
                  <input
                    type="text"
                    name="mobileNo"
                    value={inputValueClient?.mobileNo}
                    onChange={handleChangeClient}
                    placeholder="Enter Contact Number "
                    required
                    inputMode="numeric" maxLength={10}
                  />
                </div>
                <div className="subclient21">
                  <label>Email ID </label>
                  <input
                    type="email"
                    name="email"
                    value={inputValueClient?.email}
                    onChange={handleChangeClient}
                    placeholder="Enter email "
                  />
                </div>
                {/* <div className="subclient21">
                    <label>Password </label>
                    <input
                      type="text"
                      name="password"
                      value={inputValueClient?.password}
                      onChange={handleChangeClient}
                      placeholder="Enter Contact Number "
                    />
                  </div> */}
                <div className="subclient21">
                  <label>Company Type </label>
                  <select
                    name="companyType"
                    value={inputValueClient?.companyType || ""}
                    onChange={handleChangeClient}
                  >
                    <option value="">Select Company</option>
                    <option value="pvt/ltd">Pvt / Ltd</option>
                    <option value=" proprietorship">Proprietorship</option>
                    <option value="LLP">LLP</option>
                  </select>
                </div>
              </div>

              <div className="subclient3">
                <h4>Verification Details</h4>

                {/* Aadhaar Upload */}
                <div className="subclient31">
                  <label
                    htmlFor="file-upload"
                    className="custom-file-upload user_creation_btn"
                  >
                    Upload Aadhar
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    name="aadhaar"
                    accept="image/jpeg, image/png"
                    onChange={(e) => handleImageChange(e, "aadhaar")}
                  />
                  {imagePrevAdharClient && (
                    <div className="image_preview">
                      <img
                        src={imagePrevAdharClient}
                        alt="Aadhaar Preview"
                        style={{
                          maxWidth: "100%",
                          width: "120px",
                          height: "60px",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* PAN Upload */}
                <div className="subclient31">
                  <label
                    htmlFor="file-upload2"
                    className="custom-file-upload user_creation_btn"
                  >
                    Upload PAN
                  </label>
                  <input
                    id="file-upload2"
                    type="file"
                    name="pan"
                    accept="image/jpeg, image/png"
                    onChange={(e) => handleImageChange(e, "pan")}
                  />
                  {imagePrevPanClient && (
                    <div className="image_preview">
                      <img
                        src={imagePrevPanClient}
                        alt="PAN Preview"
                        style={{
                          maxWidth: "100%",
                          width: "120px",
                          height: "60px",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* GSTIN Upload */}
                <div className="subclient31">
                  <label
                    htmlFor="file-upload3"
                    className="custom-file-upload user_creation_btn"
                  >
                    Upload GSTIN
                  </label>
                  <input
                    id="file-upload3"
                    type="file"
                    name="gst"
                    accept="image/jpeg, image/png"
                    onChange={(e) => handleImageChange(e, "gst")}
                  />
                  {imagePrevGstnClient && (
                    <div className="image_preview">
                      <img
                        src={imagePrevGstnClient}
                        alt="GSTIN Preview"
                        style={{
                          maxWidth: "100%",
                          width: "120px",
                          height: "60px",
                          marginTop: "10px",
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="subclient4">
                  <button type="submit">
                    {isLoading ? "Creating..." : "Create User"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </Box>
      </Modal>

      <Modal
        open={openView}
        onClose={handleCloseView}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        {showLoader ? (

                      <div
                        style={{
                          position: "fixed",
                          top: 0,
                          left: 0,
                          width: "100vw",
                          height: "100vh",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "rgba(255, 255, 255, 0.7)", // Optional: light overlay
                          zIndex: 1300
                        }}
                      >
                    <div
                      style={{
                        backgroundColor: "#4288f1",
                        height: "200px",
                        width: "400px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "10px",
                        boxShadow: "0 0 20px rgba(0,0,0,0.3)",
                        color: "white",
                      }}
                    >
                      <img src="/images/loader.gif" alt="Loading..." style={{ width: "100px", marginBottom: "10px"}} />
                      <p style={{ fontWeight: "500",fontSize:"20px" }}>Details loaded... Please wait</p>
                    </div>
                  </div>

                   ) : (
        <Box sx={style2}>
          <div className="Bid_Submission_modal">
            <div className="useroverview_modal">
              <span onClick={handleCloseView}>
                <RxCross1 />
              </span>
            </div>
            <div className="main_userview">
              <div className="user_overveiwmodal1">
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client ID</div>
                  <div className="bid_submodalb">{selectedClient?.userId}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client Name</div>
                  <div className="bid_submodalb">{`${selectedClient?.firstName} ${selectedClient?.lastName}`}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Name</div>
                  <div className="bid_submodalb">
                    {selectedClient?.companyName}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Address</div>
                  <div className="bid_submodalb">
                    {selectedClient?.companyAddress}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Contact no.</div>
                  <div className="bid_submodalb">
                    {selectedClient?.mobileNo}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Email</div>
                  <div className="bid_submodalb">{selectedClient?.email}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Status</div>
                  <div className="bid_submodalb">{selectedClient?.status}</div>
                </div>
              </div>
              <div className="useroverview_modalimg">
                <img src="/images/image6.png" alt="Company Image" />
              </div>
            </div>

            <div className="view_mod">
              <div className="actions">
                <button
                  className="Approve"
                  onClick={() => {
                    handlerUpdateStatus(selectedClient?._id, "Approved");
                  }}
                >
                  <MdOutlineDownloadDone />
                  {isLoading ? "Approving..." : "Approve"}
                </button>
              </div>
              <div className="actions">
                <button
                  className="Deny"
                  onClick={() => {
                    handlerUpdateStatus(selectedClient?._id, "Rejected");
                  }}
                >
                  <MdNotInterested />
                  {isLoading ? "Denying..." : "Deny"}
                </button>
              </div>
              <div className="actions">
                <button className="download" onClick={handleDownload}>
                  <FaDownload />
                    {isLoading ? "Downloading..." : "Download"}
                </button>
              </div>
            </div>

            <div className="mainmodal_adhar">
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>PAN Card: </span>
                </div>
                <div>
                  {" "}
                  <img
                    src={selectedClient?.panCardPdf}
                    alt="img"
                    height={"150px"}
                    width={"200px"}
                  />
                </div>
              </div>
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>Aadhaar Card:</span>
                </div>
                <div>
                  {" "}
                  <img
                    src={selectedClient?.adharaCard}
                    alt="img"
                    height={"150px"}
                    width={"200px"}
                  ></img>{" "}
                </div>
              </div>
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>GST No. : </span>
                </div>
                <div>
                  {" "}
                  <img
                    src={selectedClient?.gstPdf}
                    alt="img"
                    height={"150px"}
                    width={"200px"}
                  ></img>{" "}
                </div>
              </div>
            </div>
          </div>
        </Box>
                   )}
      </Modal>

      <Modal
        open={open2}
        onClose={handleClose2}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style1}>
          <div className="report-main">
            <img
              src="/images/completed.gif"
              height="200px"
              width="214px"
              alt="completed-gif"
            />

            <div className="report_main_sub">
              <p>Client has been added successfully</p>
            </div>
          </div>
        </Box>
      </Modal>

      {/* delete confirmation handler */}
      <Modal
        open={open3}
        onClose={handleClose3}
        aria-labelledby="delete-modal-title"
      >
        <Box sx={style3}>
          <Typography
            id="delete-modal-title"
            variant="h6"
            gutterBottom
            sx={{ textAlign: "center" }}
          >
            Are you sure?
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
            Do you really want to delete this item? This action cannot be
            undone.
          </Typography>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}
          >
            <Button
              variant="contained"
              color="error"
              onClick={() => DeleteItem(deleteID)}
            >
              Delete
            </Button>
            <Button variant="outlined" onClick={handleClose3}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* download window using mui                 */}
      <Dialog open={openFolderModal} onClose={() => setOpenFolderModal(false)} fullWidth maxWidth="sm">
              <DialogTitle>Enter Folder Name</DialogTitle>
              <DialogContent>
                <TextField
                  autoFocus
                  margin="dense"
                  label="Folder Name"
                  type="text"
                  fullWidth
                  variant="outlined"
                  value={folderNameInput}
                  onChange={(e) => setFolderNameInput(e.target.value)}
                />
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setOpenFolderModal(false)}>Cancel</Button>
                <Button onClick={handleFolderSubmit} disabled={!folderNameInput.trim()}>
                  Download ZIP
                </Button>
              </DialogActions>
            </Dialog>  
    </>
  );
};
export default ClientCreation;