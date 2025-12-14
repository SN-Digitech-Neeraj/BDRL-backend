import React, { useState, useEffect } from "react";
import { Modal, Box, Button, Typography } from "@mui/material";
import { MdEdit, MdNotInterested, MdOutlineDownloadDone } from "react-icons/md";
import { toast } from "react-toastify";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";
import { RiTimelineView, RiVerifiedBadgeFill } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { FaDownload } from "react-icons/fa6";
import * as JSZip from "jszip";
import { saveAs } from "file-saver";
import { IoAddCircle } from "react-icons/io5";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "30%",
  height: "80%",
  backgroundColor: "background.paper",
  border: "none",
  outline: "none",
  overflow: "auto",
  borderRadius: "10px",
  boxShadow: 24,
  p: 3,
};

const style1 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  height: "90%",
  backgroundColor: "background.paper",
  boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
  p: 3,
  border: "none !important",
  outline: "none",
  overflow: "auto",
  scrollbarWidth: "none",
  zIndex: "1100",
  borderRadius: "10px",
};
const style2 = {
  ...style1,
  width: "30%",
  height: "85%",
};
const style3 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  backgroundColor: "background.paper",
  border: "none !important",
  outline: "none",
  overflow: "auto",
  scrollbarWidth: "none",
  zIndex: "1100",
  width: "30%",
  height: "25%",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};

const ProofOfDelivery = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const [isLoading, setIsLoading] = useState(false);

  const [selectedData, setSelectedData] = useState(null);
  const [open1, setOpen1] = useState(false);
  const handleOpen1 = (data) => {
    setSelectedData(data);
    setOpen1(true);
    // setSelectedImage(data?.rcPdf)
  };
  const handleClose1 = () => setOpen1(false);

  const [open, setOpen] = useState(false);
  // Update the handleOpen function to initialize dates
  const handleOpen = (data) => {
    setSelectedData(data?.queryDetails);
    // Set initial dates from backend data
    setPodDate({
      billDate: data?.queryDetails?.billDate?.split("T")[0] || "", // Convert ISO date to YYYY-MM-DD format
      receivePODDate: data?.queryDetails?.receivePODDate?.split("T")[0] || "",
      awbNumber: data?.queryDetails?.awbNumber || "",
    });
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  // const [deleteID, setDeleteID] = useState("");
  const [open3, setOpen3] = useState(false);
  const handleOpen3 = (id) => {
    setOpen3(true);
    // setDeleteID(id);
  };
  const handleClose3 = () => {
    setOpen3(false);
    // setDeleteID("");
  };
  const [deleteID, setDeleteID] = useState("");
  const [open2, setOpen2] = useState(false);
  const handleOpen2 = (id) => {
    setOpen2(true);
    setDeleteID(id);

    // Find the selected bid data
    const selectedBid = data.find((bid) => bid.queryDetails?._id === id);

    // Set initial values
    setPodDate({
      awbNumber: selectedBid?.queryDetails?.awbNumber || "",
      awbDate: selectedBid?.queryDetails?.awbDate?.split("T")[0] || "", // Convert ISO to yyyy-MM-dd
      // Preserve other dates if needed
      billDate: "",
      receivePODDate: "",
    });
  };
  const handleClose2 = () => {
    setOpen2(false);
    setDeleteID("");
  };

  const [charges, setCharges] = useState({
    queryId: "",
    loadingCharge: "",
    unloadingCharge: "",
    otherCharge: "",
    minusOtherCharge: "",
    TDS: "",
    dentationCharge: "",
  });

  const [open4, setOpen4] = useState(false);
  const handleOpen4 = (data) => {
    setCharges((prev) => ({
      queryId: data?.queryDetails?._id,
      loadingCharge: data?.clientInvoice?.loadingCharge || 0,
      unloadingCharge: data?.clientInvoice?.unloadingCharge || 0,
      otherCharge: data?.clientInvoice?.otherCharge || 0,
      minusOtherCharge: data?.clientInvoice?.minusOtherCharge || 0,
      TDS: data?.clientInvoice?.TDS || 0,
      dentationCharge: data?.clientInvoice?.dentationCharge || 0,
    }));
    setOpen4(true);
  };
  const handleClose4 = () => setOpen4(false);
  // const [pod, setPod] = useState(null);
  const [podPreview, setPodPreview] = useState(null);
  const [uploadPOD, setUploadPOD] = useState(null);
  const [podDate, setPodDate] = useState({
    billDate: "",
    receivePODDate: "",
    awbNumber: "",
    awbDate: "", // Add
  });

  const handleDateChange = (e) => {
    const { name, value } = e.target;

    setPodDate((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  console.log("billDAte:", podDate?.billDate);
  console.log("receivePODDate:", podDate?.receivePODDate);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    console.log("filefile", file);

    if (file) {
      const fileType = file.type;
      const allowedTypes = ["image/jpeg", "image/png"];

      if (!allowedTypes.includes(fileType)) {
        alert("Only JPG and PNG images are allowed!");
        return;
      }

      const fileURL = URL.createObjectURL(file);
      setUploadPOD(file);
      setPodPreview(fileURL);
    }
  };

  // Function to fetch all bids
  const getAllBids = () => {
    const config = {
      url: ApiUrl?.getallQuotation,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          // Filter bids with imageLR and set data
          console.log("PODReceipt", res?.data);
          const filteredData = res?.data.filter(
            (bid) => bid?.queryDetails?.imagePOD ?? false
          );
          setData(filteredData);

          console.log("filteredData", filteredData);
        } else {
          console.error("Error fetching bids:", res.message);
        }
      },
      (error) => {
        console.error("Error fetching bids:", error);
      }
    );
  };

  // Function to handle updating the status of a vendor's bid
  const handlerUpdateStatus = (queryid, PODApproval) => {
    console.log("queryid", queryid);
    console.log("PODApproval", PODApproval);

    const config = {
      url: ApiUrl?.updateLrStatus,
      method: "put",
      body: {
        queryId: queryid,
        PODApproval,
      },
    };

    setIsLoading(true);
    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res.error) {
          handleClose3();
          toast.success(res.message);
          getAllBids();
        } else {
          toast.error(res.message);
        }
      },
      (error) => {
        setIsLoading(false);
        toast.error(error.message);
      }
    );
  };

  // const fromDateHandler = (value) => {
  //     const date = new Date(value);
  //     const indiaTime = new Date(date.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

  //     const formattedDate = indiaTime
  //         .toLocaleDateString('en-GB');  // 'en-GB' ensures dd/mm/yyyy format
  //     return formattedDate;
  // };

  const handlerUpdatePOD = (e, vendorId) => {
    e.preventDefault();

    if (!podDate?.billDate || !podDate?.receivePODDate) {
      return toast.error("Please add both Bill Date and POD Received Date.");
    }

    // const billDate = fromDateHandler(podDate?.billDate);
    // const receivePODDate = fromDateHandler(podDate?.receivePODDate);

    if (!(podDate?.billDate <= podDate?.receivePODDate)) {
      return toast.error("Bill Date should be earlier than POD Received Date.");
    }

    const form = new FormData();
    form.append("queryId", vendorId);
    form.append("uploadPOD", uploadPOD);
    form.append("unloadingCharge", selectedData?.unloadingCharge);
    form.append("dentationCharge", selectedData?.dentationCharge);
    form.append("otherCharge", selectedData?.otherCharge);
    form.append("billDate", podDate?.billDate);
    form.append("receivePODDate", podDate?.receivePODDate);

    console.log("formdataB", podDate?.billDate);
    console.log("formdataR", podDate?.receivePODDate);

    console.log("formData", ...form);

    setIsLoading(true);
    const config = {
      url: ApiUrl?.updatePod,
      method: "PUT",
      body: form,
    };

    console.log("config", config);
    APIRequestWithFile(
      config,
      (res) => {
        setIsLoading(false);
        if (!res.error) {
          handleClose();
          toast.success(res?.message);
          handleOpen3();
          setPodPreview(null);
          setPodDate({
            uploadPOD: null,
            billDate: "",
            receivePODDate: "",
            awbNumber: "",
          });
          getAllBids();
        } else {
          toast.error(res?.message);
        }
      },
      (err) => {
        setPodPreview(null);
        setIsLoading(false);
        toast.error(`Error: ${err?.message}`);
      }
    );
  };


  const [showLoader, setShowLoader] = useState(false);
    useEffect(() => {
      if (open1) {
        setShowLoader(true); 
        const timer = setTimeout(() => {
          setShowLoader(false); 
        }, 2000);
  
        return () => clearTimeout(timer); 
      }
    }, [open1]);
  

  const handlerUpdateAwb = (e, vendorId) => {
    e.preventDefault();

    const form = new FormData();
    form.append("queryId", vendorId);

    if (podDate?.awbNumber) {
      form.append("awbNumber", podDate?.awbNumber);
    }
    if (podDate?.awbDate) {
      form.append("awbDate", podDate?.awbDate);
    }

    setIsLoading(true);
    const config = {
      url: ApiUrl?.updatePod,
      method: "PUT",
      body: form,
    };

    console.log("config", config);
    APIRequestWithFile(
      config,
      (res) => {
        setIsLoading(false);
        toast.success(res?.message);
        handleClose2();
        setPodDate({
          billDate: "",
          receivePODDate: "",
          awbNumber: "",
          awbDate: "",
        });
        getAllBids();
      },
      (err) => {
        setPodPreview(null);
        setIsLoading(false);
        toast.error(`Error: ${err?.message}`);
      }
    );
  };

  const handleDownload = async (e, url) => {
      console.log(url, "=<urlimage");
      setIsLoading(true);
      const imageUrl = url;
  
      if (!imageUrl) {
        toast.error("No image available to download.");
        setIsLoading(false);
        return;
      }
  
      try {
        const response = await fetch(imageUrl);
        if (!response.ok) throw new Error("Failed to fetch image");
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = imageUrl.split("/").pop() || "LR_image.jpg"; // Extract filename
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        toast.success("Image downloaded successfully!");
      } catch (error) {
        console.error("Error downloading image:", error);
        toast.error("Failed to download image.");
      } finally {
        setIsLoading(false);
      }
    };

  // LR MEMO DownLoade
  const handlePodMemoDownload = (e) => {
    e.preventDefault();
    console.log("changes", charges);
    setIsLoading(true);
    const config = {
      url: ApiUrl?.downloadPOD,
      method: "POST",
      body: charges,
    };
    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          console.log("LRdownloade", res?.data);

          const pdfUrl = res?.data;
          fetch(pdfUrl)
            .then((response) => response.blob())
            .then((blob) => {
              const link = document.createElement("a");
              const url = window.URL.createObjectURL(blob); // Create an object URL for the blob
              link.href = url;

              link.download = pdfUrl.split("/").pop();

              // Trigger the click event to start the download
              link.click();

              window.URL.revokeObjectURL(url);
            })
            .catch((error) => {
              console.error("Error fetching the PDF file:", error);
              toast.error("Failed to download the memo.");
            });
          toast.success(res?.message);
          setIsLoading(false);
          setCharges({
            queryId: Number,
            loadingCharge: Number,
            unloadingCharge: Number,
            otherCharge: Number,
            minusOtherCharge: Number,
            TDS: Number,
            dentationCharge: Number,
          });
          handleClose4();
        } else {
          console.error("Error fetching bids:", res.message);
          toast.error(res.message);
        }
      },
      (error) => {
        setIsLoading(false);
        console.error("Error fetching bids:", error);
        toast.error("Something went wrong while fetching the memo.");
      }
    );
  };

  // Pagination handler
  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const [searchQuery, setSearchQuery] = useState({
    truckNumber: "",
    // driverNumber: "",
  });

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
    setCurrentPage(1);
  };

  const viewData = ["pending", "Approve", "Reject"];
  const [selectedValue, setSelectedValue] = useState("pending");

  const filteredData = data.filter((truck) => {
    const statusMatch =
      truck?.queryDetails?.PODApproval.toLowerCase() ===
      selectedValue.toLowerCase();
    const truckNumber = searchQuery.truckNumber
      ? truck?.contactDetails?.truckNumber
          ?.toLowerCase()
          .includes(searchQuery.truckNumber.toLowerCase())
      : true;
    // const driverNumber = searchQuery.driverNumber
    //     ? truck?.driverNumber?.includes(searchQuery.driverNumber)
    //     : true;

    return statusMatch && truckNumber;
    //  && driverNumber;
  });

  const totalPages = Math.ceil(filteredData.length / limit) || 1;

  const paginatedData = filteredData.slice(
    (currentPage - 1) * limit,
    currentPage * limit
  );

  console.log("paginatedData", paginatedData);

  useEffect(() => {
    getAllBids();
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedValue, searchQuery]);

  return (
    <>
      <TitleChanger title="Proof Of Delivery (POD) " />
      <BreadCrumb pageTitle="Proof Of Delivery (POD) " />
      <div
        style={{
          display: "flex",
          textAlign: "center",
          justifyContent: "space-between",
        }}
      >
        <div className="Usercreation_butt1">
          {viewData.map((value) => (
            <button
              key={value}
              className={`report_butt ${
                value === selectedValue ? "active" : ""
              }`}
              onClick={() => {
                setSelectedValue(value);
                setCurrentPage(1);
              }}
            >
              {value}
            </button>
          ))}
        </div>
        <div style={{ display: "flex" }}>
          {/* <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}> */}
          <div className="UserCreation_search">
            <input
              style={{ width: "200px" }}
              type="text"
              name="truckNumber"
              value={searchQuery?.truckNumber}
              onChange={handleSearchChange}
              placeholder="Search truckNumber"
            />
          </div>
          {/* <div className="UserCreation_search">
                        <input
                            type="text"
                            name="driverNumber"
                            value={searchQuery?.driverNumber}
                            onChange={handleSearchChange}
                            placeholder="Search driverNumber"
                        />
                    </div> */}
        </div>
      </div>
      <div className="Report">
        <hr />
      </div>
      <div className="table_info">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Tender ID</th>
              <th>Truck Number</th>
              <th>Trip</th>
              <th>Tender Category</th>
              <th>{`Trip Budget (Rs.)`}</th>
              <th>{`Received Bids (Rs.)`}</th>
              <th>Awb Number</th>
              <th>POD Status</th>
              <th>View</th>
              <th>Edit</th>
              <th>Bill</th>
              <th>Awb</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData?.map((bid, index) => (
                <tr key={bid._id}>
                  <td>{(currentPage - 1) * limit + index + 1}.</td>
                  <td>{bid?.queryDetails?.queryId}</td>
                  <td>{bid?.contactDetails?.truckNumber}</td>
                  <td>{`${bid?.queryDetails?.pickup?.location} To ${bid?.queryDetails?.drop?.location}`}</td>
                  <td>{bid?.materialCategory}</td>
                  <td>{bid?.queryDetails?.budget}</td>
                  <td>{bid?.amount}</td>
                  <td>{bid?.queryDetails?.awbNumber}</td>
                  <td>{bid?.queryDetails?.PODApproval}</td>
                  <td>
                    <div className="actions">
                      <div className="view" onClick={() => handleOpen1(bid)}>
                        <RiTimelineView />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="actions">
                      <div className="delete" onClick={() => handleOpen(bid)}>
                        <MdEdit />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="delete" onClick={() => handleOpen4(bid)}>
                      <FaDownload />
                    </div>
                  </td>
                  <td>
                    <div className="actions">
                      <Button
                        variant="outlined"
                        onClick={() => handleOpen2(bid?.queryDetails?._id)}
                      >
                        <IoAddCircle size={12} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11">No Bid quotations available</td>
              </tr>
            )}
          </tbody>
        </table>
        {/* Pagination Controls */}
        {totalPages > 0 && (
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
        )}
      </div>

      {/* View Data */}
      <Modal
        open={open1}
        onClose={handleClose1}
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
        <Box sx={style1}>
          <div className="Bid_Submission_modal">
            <div className="useroverview_modal">
              <span onClick={handleClose1}>
                <RxCross1 />
              </span>
            </div>
            <div className="main_userview">
              <div className="user_overveiwmodal1">
                <h4>Vendor Details</h4>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Vendor ID :</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.userId}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Vendor Name :</div>
                  <div className="bid_submodalb">{`${selectedData?.vendorDetails?.responsibleStaff}`}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Name :</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.companyName}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Type :</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.companytype}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Address :</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.companyAddress}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Contact no. :</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.mobileNo}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Email :</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.email}
                  </div>
                </div>
              </div>
              <div className="user_overveiwmodal1">
                <h4>Client Details</h4>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client ID :</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.clientId}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client Name :</div>
                  <div className="bid_submodalb">{`${selectedData?.queryDetails?.clientName}`}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Name :</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.company}
                  </div>
                </div>

                {/* <div className="bid_submodalA">
                  <div className="bid_submodala">Client Contact :</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.clientMobile}
                  </div>
                </div> */}
              </div>
            </div>
            <div className="main_userview">
              <div className="user_overveiwmodal1">
                <h4>Query Details</h4>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Truck Number : </div>
                  <div className="bid_submodalb">
                    {selectedData?.contactDetails?.truckNumber}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Driver Contact : </div>
                  <div className="bid_submodalb">
                    {selectedData?.contactDetails?.driverContact}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">UnLoading Charges :</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.unloadingCharge} Rs.
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Dentation Charges :</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.dentationCharge} Rs.
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">TDS Charge : </div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.TDS} Rs.
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Other Charge POD :</div>
                  <div className="bid_submodalb">{`${selectedData?.queryDetails?.otherCharge}`} Rs.</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Late POD Deducte Amount :</div>
                  <div className="bid_submodalb">{`${selectedData?.queryDetails?.latePODDeduction}`} Rs.</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Late POD Days :</div>
                  <div className="bid_submodalb">{`${selectedData?.queryDetails?.latePODDays}`}</div>
                </div>
              </div>
            </div>

            <div className="view_mod">
              {/* <div className="actions">
                                <button
                                    className="Approve"
                                    onClick={() => handlerUpdateStatus(selectedData?.queryDetails?._id, "Approve")}
                                >
                                    <MdOutlineDownloadDone />
                                    {isLoading ? "Approving..." : "Approve"}
                                </button>
                            </div> */}
              {/* <div className="actions">
                                <button
                                    className="Deny"
                                    onClick={() => handlerUpdateStatus(selectedData?.queryDetails?._id, "Reject")}
                                >
                                    <MdNotInterested />
                                    {isLoading ? "Denying..." : "Deny"}
                                </button>
                            </div> */}
              <div className="actions">
                <button className="download" onClick={(e) =>
                    handleDownload(e, selectedData?.queryDetails?.imagePOD)
                  }>
                  <FaDownload />
                  Download
                </button>
              </div>
            </div>

            <div className="mainmodal_adhar">
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>{`Proof OF Receipt (POD)`}</span>
                </div>
                <div
                  style={{
                    width: "750px",
                    height: "400px",
                    objectFit: "cover",
                    flexShrink: "2",
                  }}
                >
                  <img
                    src={selectedData?.queryDetails?.imagePOD}
                    alt="img"
                    height={"100%"}
                    width={"100%"}
                  />
                </div>
              </div>
            </div>
          </div>
        </Box>
                   )}
      </Modal>

      {/* Edit POD model */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="main-client">
            <form onSubmit={(e) => handlerUpdatePOD(e, selectedData?._id)}>
              <div className="subclient1">
                <h3>Edit POD Details</h3>
                <strong onClick={handleClose}>
                  <RxCross1 />
                </strong>
              </div>
              <div className="subclient2">
                <div className="subclient21">
                  <label>Unloading Charge</label>
                  <input
                    type="text"
                    placeholder="Enter Unloading Charge"
                    value={selectedData?.unloadingCharge || ""}
                    onChange={(e) =>
                      setSelectedData({
                        ...selectedData,
                        unloadingCharge: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>Detention charge</label>
                  <input
                    type="text"
                    placeholder="Enter Detention changes"
                    value={selectedData?.dentationCharge || ""}
                    onChange={(e) =>
                      setSelectedData({
                        ...selectedData,
                        dentationCharge: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>Other Charge</label>
                  <input
                    type="text"
                    placeholder="Enter otherCharges "
                    value={selectedData?.otherCharge || ""}
                    onChange={(e) =>
                      setSelectedData({
                        ...selectedData,
                        otherCharge: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>Select UnLoading Date</label>
                  <input
                    type="date"
                    name="billDate"
                    value={podDate?.billDate}
                    onChange={handleDateChange}
                  />
                </div>
                <div className="subclient21">
                  <label>Select POD Received date</label>
                  <input
                    type="date"
                    name="receivePODDate"
                    value={podDate?.receivePODDate}
                    onChange={handleDateChange}
                  />
                </div>

                <div className="upload_file" style={{ marginBottom: "10px" }}>
                  <div className="upload_file">
                    <label
                      htmlFor="profile-upload"
                      className="custom-file-upload"
                    >
                      Select POD
                    </label>
                    <input
                      id="profile-upload"
                      type="file"
                      onChange={handleImageChange}
                    />
                  </div>

                  {podPreview && (
                    <div className="image_preview">
                      <img src={podPreview} alt="Profile Preview" />
                    </div>
                  )}
                </div>

                <div className="actions">
                  <button type="submit" className="download">
                    <MdOutlineDownloadDone />
                    {isLoading ? "updating..." : "save"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </Box>
      </Modal>

      {/* Downloade modal */}
      <Modal
        open={open4}
        onClose={handleClose4}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style2}>
          <div className="main-client">
            <form onSubmit={handlePodMemoDownload}>
              <div className="subclient1">
                <h3>Client Final Invoice</h3>
                <strong onClick={handleClose4}>
                  <RxCross1 />
                </strong>
              </div>
              <div className="subclient2">
                <div className="subclient21">
                  <label>Loading Charge</label>
                  <input
                    type="number"
                    placeholder="Enter loading Charge"
                    value={charges?.loadingCharge}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        loadingCharge: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>UnLoading Charge</label>
                  <input
                    type="number"
                    placeholder="Enter unloadingCharge "
                    value={charges?.unloadingCharge}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        unloadingCharge: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>Other Charge +</label>
                  <input
                    type="number"
                    placeholder="Enter otherCharge changes"
                    value={charges?.otherCharge}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        otherCharge: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>{`Other Charge -`}</label>
                  <input
                    type="number"
                    placeholder="Enter (-) minus OtherCharge  "
                    value={charges?.minusOtherCharge}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        minusOtherCharge: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>

                <div className="subclient21">
                  <label>Dentation Charge</label>
                  <input
                    type="number"
                    placeholder="Enter dentationCharge  "
                    value={charges?.dentationCharge}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        dentationCharge: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>TDS</label>
                  <input
                    type="number"
                    placeholder="Enter TDS Charge "
                    value={charges?.TDS}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        TDS: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>

                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                  className="actions"
                >
                  <Button
                    sx={{ backgroundColor: "#4288F1" }}
                    variant="contained"
                    type="submit"
                  >
                    {isLoading ? (
                      "Downloading..."
                    ) : (
                      <>
                        <FaDownload /> Download
                      </>
                    )}
                  </Button>
                  <Button variant="outlined" onClick={handleClose4}>
                    Cancel
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </Box>
      </Modal>

      {/* confirmation modal */}
      <Modal
        open={open3}
        onClose={handleClose3}
        aria-labelledby="delete-modal-title"
      >
        <Box sx={style3}>
          <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
            {`Please Approve or Deny this POD (Proof Of Delivery) !!!`}
          </Typography>
          <Box>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Button
                variant="contained"
                color="error"
                onClick={() =>
                  handlerUpdateStatus(selectedData?._id, "Approve")
                }
              >
                <MdOutlineDownloadDone />
                {isLoading ? "Approving..." : "Approve"}
              </Button>
              <Button
                variant="outlined"
                onClick={() => handlerUpdateStatus(selectedData?._id, "Reject")}
              >
                <MdNotInterested />
                {isLoading ? "Denying..." : "Deny"}
              </Button>
            </div>
          </Box>
        </Box>
      </Modal>

      {/* delete confirmation handler */}
      <Modal
        open={open2}
        onClose={handleClose2}
        aria-labelledby="delete-modal-title"
      >
        <Box sx={style2}>
          {/* <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
                        {`Please `}
                    </Typography> */}
          <Box>
            <div className="main-client">
              <form onSubmit={(e) => handlerUpdateAwb(e, deleteID)}>
                <div className="subclient1">
                  <h3>Add AWB Number & Date</h3>
                  <strong onClick={handleClose2}>
                    <RxCross1 />
                  </strong>
                </div>
                <div className="subclient2">
                  <div className="subclient21">
                    <label>AWB No.</label>
                    <input
                      type="text"
                      name="awbNumber"
                      value={podDate?.awbNumber || ""}
                      onChange={handleDateChange}
                      placeholder="Enter awb number"
                      required
                    />
                  </div>
                  <div className="subclient21">
                    <label>Date</label>
                    <input
                      type="date"
                      name="awbDate"
                      value={podDate?.awbDate || ""}
                      onChange={handleDateChange}
                      required
                    />
                  </div>

                  <div className="actions">
                    <button type="submit" className="download">
                      <MdOutlineDownloadDone />
                      {isLoading ? "update..." : "save"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default ProofOfDelivery;
