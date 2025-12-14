
import React, { useState, useEffect } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import { Modal, Box, Table } from "@mui/material";
import { APIRequest, ApiUrl } from "../../utils/api";
import { FaDownload } from "react-icons/fa";
import { FcViewDetails } from "react-icons/fc";
import { FcMoneyTransfer } from "react-icons/fc";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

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
  height: 600,
};
const style1 = {
  ...style,
  width: 360,
  height: 264,
  borderRadius: "10px",
  boxShadow: 24,
  p: 2,
};

const downloadModalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 350,
  height: 340,
  bgcolor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "8px",
  boxShadow: 24,
  p: 4,
};

const viewModalStyle = {
  position: "absolute",
  top: "10%",
  left: "50%",
  transform: "translate(-50%, 0)",
  width: 930,
  height: 550,
  bgcolor: "background.paper",
  border: "1px solid #ccc",
  outline: "none",
  borderRadius: "20px",
  boxShadow: 12,
  overflow: "auto",
  p: 3,
};

const VendorPaymentHistory = () => {
  const [open, setOpen] = useState(false);
  const [modalType, setModalType] = useState(null); // "download" or "view"
  const [selectedBid, setSelectedBid] = useState(null);

  const [open2, setOpen2] = useState(false);
  const handleClose2 = () => setOpen2(false);
  const handleOpen2 = () => {
    setOpen2(true);
    setOpen(false);
    setTimeout(() => {
      handleClose2();
    }, 2000);
  };
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;
  const [totalItems, setTotalItems] = useState(0);
  const [paymentData, setPaymentData] = useState([]);
  const [paidAmount, setPaidAmount] = useState("");
  const [payDate, setPayDate] = useState("");
  const [description, setDescription] = useState("");

  console.log("querId*******", selectedBid?._id);
  console.log("invoice details*******", selectedBid?.invoiceDetails?._id);

  console.log("GoodnewsData", paidAmount, payDate, description);

  const fetchAllPayments = () => {
    const config = {
      url: ApiUrl?.getVendorPayment,
      method: "GET",
    };

    APIRequest(
      config,
      (res) => {
        // console.log(res);

        if (res?.data) {
          setPaymentData(res.data);
          console.log("vendor payment data:",res.data);
          const totalCount = res.data.totalCount || 0;
          setTotalItems(totalCount);
          setTotalPages(Math.ceil(totalCount / limit));
        }
      },
      (err) => console.error("Error fetching payments:", err)
    );
  };

  // console.log(paymentData);


  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // const handleIconClick = (bid, type) => {
  //   // setSelectedBid(bid?._id);
  //   setSelectedBid(bid);

  //   console.log("bid:", bid?._id);
  //   console.log("selected bid:", selectedBid);
  //   setModalType(type);
  //   setOpen(true);
  //   if (type === "download") {
  //     setPaidAmount("");
  //     setPayDate("");
  //     setDescription("");
  //   }
  // };

  const handleIconClick = (bid, type) => {
    setSelectedBid(bid); // store full bid object
    console.log("vendor view bid:",bid);
    setModalType(type);
    setOpen(true);
    if (type === "download") {
      setPaidAmount("");
      setPayDate("");
      setDescription("");
    }
  };

  const handleCloseModal = () => {
    setOpen(false);
    setSelectedBid(null);
    setModalType(null);
  };

  useEffect(() => {
    fetchAllPayments();
  }, [currentPage]);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("data");
    console.log();
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  // Helper to convert YYYY-MM-DD to DD/MM/YYYY
  const formatDateToDMY = (isoDate) => {
    if (!isoDate) return "";
    const [year, month, day] = isoDate.split("-");
    return `${day}-${month}-${year}`;
  };

  // POST handler
  // const handleSavePayment = () => {
  //   if (!paidAmount) {
  //     toast.error("Please fill the amount");
  //     return;
  //   }
  //   if (!payDate) {
  //     toast.error("Please fill the date");
  //     return;
  //   }

  //   const formattedDate = formatDateToDMY(payDate);
  //   const payload = {
  //     quotationId: selectedBid?._id,
  //     paidAmount: Number(paidAmount),
  //     description,
  //     payDate: formattedDate,
  //   };

  //   console.log("payload**********", payload);

  //   APIRequest(
  //     {
  //       url: ApiUrl.vendorPayPayment, // make sure this matches your backend endpoint
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         ...getAuthHeaders(),
  //       },
  //       body: payload,
  //     },
  //     (res) => {
  //       toast.success("Payment received!");
  //       handleCloseModal();
  //       fetchAllPayments(); // refresh your table
  //     },
  //     (err) => {
  //       console.error(err);
  //       alert("Error saving payment");
  //     }
  //   );
  // };

  const [showLoader, setShowLoader] = useState(false);
  const handleSavePayment = () => {
    setShowLoader(true);
    if (!paidAmount) {
      toast.error("Please fill the amount");
      setShowLoader(false);
      return;
    }
    if (!payDate) {
      toast.error("Please fill the date");
      setShowLoader(false);
      return;
    }

    const formattedDate = formatDateToDMY(payDate);
    const payload = {
      quotationId: selectedBid?._id,
      paidAmount: Number(paidAmount),
      description,
      payDate: formattedDate,
    };

    console.log("Sending payload:", payload);

    APIRequest(
      {
        url: ApiUrl.vendorPayPayment,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: payload,
      },
      (res) => {
        // toast.success("Payment sent!");
        setOpen(false);
        handleOpen2();
        handleCloseModal();
        fetchAllPayments();
        setShowLoader(false);
      },
      (err) => {
        console.error("API Error:", err);
        setShowLoader(false);
        toast.error(err?.message || "Error saving payment");
      }
    );
  };

  const [searchQuery, setSearchQuery] = useState({
      tendorId: "",
    });
  
    const handleSearchChange = (e) => {
      const { name, value } = e.target;
      setSearchQuery((prev) => ({
        ...prev,
        [name]: value,
      }));
      setCurrentPage(1);
    };

    const filteredData = paymentData.filter((bid) =>
      bid?.queryDetails?.queryId?.toLowerCase().includes(searchQuery.tendorId.toLowerCase())
    );


  return (
    <>
      <TitleChanger title="Bid Submission" />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Vendor Payment History</h2>
        <input
          type="text"
          name="tendorId"
          value={searchQuery?.tendorId}
          onChange={handleSearchChange}
          placeholder="Search by Tender Id"
          style={{ padding: "5px", borderRadius: "5px" }}
        />
      </div>

      <div className="table_info">
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Bid Date</th>
              <th>Tender ID</th>
              <th>Vendor Company</th>
              <th>Vendor Name</th>
              <th>Trip</th>
              <th>Bid Amount</th>
              <th>Pay Amount</th>
              <th>View Details</th>
            </tr>
          </thead>
          <tbody>
            {paymentData.length > 0 ? (
              filteredData.map((bid, index) => (
                <tr key={bid._id}>
                  <td>{(currentPage - 1) * limit + index + 1}</td>
                  <td>{new Date(bid?.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}</td>
                  <td>{bid?.queryDetails?.queryId}</td>
                  <td>{bid?.vendorDetails?.companyName}</td>
                  <td>{bid?.vendorName}</td>
                  <td>{bid?.trip}</td>
                  <td>{bid?.amount}</td>
                  <td
                    style={{ textAlign: "center", cursor: "pointer" }}
                    onClick={() => handleIconClick(bid, "download")}
                  >
                    <FcMoneyTransfer style={{ color: "green" }} />
                  </td>
                  <td
                    style={{ textAlign: "center", cursor: "pointer" }}
                    onClick={() => handleIconClick(bid, "view")}
                  >
                    <FcViewDetails />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="11">No payments available</td>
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

      {/* Modal Content Based on Type */}

      <Modal open={open} onClose={handleCloseModal}>
        <Box
          sx={modalType === "download" ? downloadModalStyle : viewModalStyle}
        >

          {modalType === "download" && selectedBid && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "15px",
              }}
            >
              <div>
                <label>
                  Pay Amt :<span></span>
                </label>{" "}
                <br />
                <input
                  type="number"
                  placeholder="Enter Pay Amount"
                  className="recived_form_input"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(e.target.value)}
                />
              </div>
              <div>
                <label>Pay Date :</label>
                <br />
                <input
                  type="date"
                  placeholder="Select Date"
                  className="recived_form_input"
                  value={payDate}
                  onChange={(e) => setPayDate(e.target.value)}
                />
              </div>
              <div>
                <label>Description :</label>
                <br />
                <textarea
                  placeholder="Enter description of Paid Amount ..."
                  className="recived_form_input"
                  rows={3}
                  cols={30}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div style={{ display: "flex", flex: "1", gap: "10px" }}>
                <button
                  className="recived_form_input"
                  style={{ color: "white", backgroundColor: "#1976d2", border: "none", height: "35px" }}
                  onClick={handleSavePayment}
                >
                  Save
                </button>
                <button
                  onClick={handleCloseModal}
                  className="recived_form_input"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {modalType === "view" && selectedBid && (

            <>

              <h2
                style={{
                  padding: "5px",
                  marginBottom: "20px",
                  textAlign: "center",
                  marginTop: "-20px",
                  borderBottom: "1px solid #eee",
                }}
              >
                Vendor Payment Details
              </h2>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: "40px",
                  padding: "20px",
                  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                }}
              >

                <div style={{ flex: "1 1 300px", maxWidth: "500px",marginTop:"-25px" }}>
                  <h3 style={{ marginBottom: "10px",textAlign:"center" }}>Payment Details</h3>

                  {[
                    ["Bid Amount", `${selectedBid?.amount} Rs.`],
                    ["Loading Charge", `+ ${selectedBid?.queryDetails?.loadingCharge} Rs.`],
                    ["Unloading Charge", `+ ${selectedBid?.queryDetails?.unloadingCharge} Rs.`],
                    ["Other Charge POD", `+ ${selectedBid?.queryDetails?.otherCharge} Rs.`],
                    ["Other Charge LR", `+ ${selectedBid?.queryDetails?.otherChargeLR} Rs.`],
                    ["Platform Fee", `- ${selectedBid?.advancesDetails?.platformFee ?? 0} Rs.`],
                    ["Detention Charge", `+ ${selectedBid?.queryDetails?.dentationCharge} Rs.`],
                    ["Late POD Deduction", `- ${selectedBid?.queryDetails?.latePODDeduction} Rs.(After 15 days, 100 Rs. fine per day)`],
                    ["Late POD Days", `${selectedBid?.queryDetails?.latePODDays} Days`],
                    ["TDS Amount", `- ${selectedBid?.queryDetails?.TDS} Rs.`],
                    
                    ["Payment Status",
                      <span style={{ color: selectedBid?.paymentStatus === "Payment is pending" ? "red" : "green" }}>
                        {selectedBid?.paymentStatus}
                      </span>
                    ]
                  ].map(([label, value], index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <div style={{ fontWeight: "bold", flex: 1 }}>{label}:</div>
                      <div style={{ flex: 1, textAlign: "right", color: "#444" }}>{value || "-"}</div>
                      
                    </div>
                  ))}
                  <hr style={{ margin: "12px 0", borderColor: "#eee" }} />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#111",
                    }}
                  >
                    <div style={{ color: "#1976d2", fontSize: "17px" }}>Grand Total Amt:</div>
                    <div style={{ fontWeight: 500, fontSize: "15px", color: "#1976d2" }}>
                      {selectedBid?.grandTotal} Rs.
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: "10px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      fontWeight: "500",
                      fontSize: "14px",
                      color: "#333",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Paid Amount:</span>
                      <span>{selectedBid?.totalPaidAmount} Rs.</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Remaining Amount:</span>
                      <span>{selectedBid?.totalRemainingAmount} Rs.</span>
                    </div>
                    <button style={{
                      padding: "5px 15px",
                      marginTop: "4px",
                      cursor: "pointer",
                      backgroundColor: "#1976d2",
                      color: "white",
                      border: "none",
                      width:"150px",
                      marginLeft:"30%"
                    }} onClick={() => handleIconClick(selectedBid, "download")} >Pay Amount</button>
                  </div>
                </div>

                {/* Right Section (Charges and Totals) */}
                <div style={{ flex: "1 1 300px", maxWidth: "400px",marginTop:"-25px" }}>
                  <h3 style={{ marginBottom: "10px",textAlign:"center" }}>Vender Details</h3>

                  {[
                    ["Vendor Name", selectedBid?.vendorName],
                    ["Mobile No", selectedBid?.vendorDetails?.mobileNo],
                    ["Vendor Company", selectedBid?.vendorDetails?.companyName],
                    [
                      "Bid Date",
                      new Date(selectedBid?.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }),
                    ],
                    ["Tendor ID", selectedBid?.queryDetails?.queryId],

                  ].map(([label, value], index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <div style={{ fontWeight: "bold", flex: 1 }}>{label}:</div>
                      <div style={{ flex: 1, textAlign: "right", color: "#444" }}>{value || "-"}</div>
                    </div>
                  ))}

                  <hr></hr>

                  <h3 style={{ marginBottom: "10px", textAlign: "center" }}>Advance Details</h3>

                {selectedBid?.advancesDetails ? (
                  [
                    ["Advance Payment", `${selectedBid.advancesDetails.advancePayment ?? 0} Rs.`],
                    ["Advance payment in (%)", `${selectedBid.advancesDetails.takeAdvance ?? 0}`],
                    [
                      "Advance payment status",
                      <span style={{ color: selectedBid.advancesDetails.status === "Paid" ? "green" : "red" }}>
                        {selectedBid.advancesDetails.status ?? "Unpaid"}
                      </span>,
                    ],
                  ].map(([label, value], index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <div style={{ fontWeight: "bold", flex: 1 }}>{label}:</div>
                      <div style={{ flex: 1, textAlign: "right", color: "#444" }}>{value || "-"}</div>
                    </div>
                  ))
                ) : (
                  <div style={{ textAlign: "center", color: "gray" }}>No advance details available.</div>
                )}

                  <hr></hr>
                  <h3 style={{ marginBottom: "10px",textAlign:"center" }}>Remaining Balance</h3>

                  {[
                    ["Remaining Balance", `${selectedBid?.remainingBalance?.remainingBalance ?? 0} Rs.`],
                    ["Remaining payment status",
                      <span style={{ color: selectedBid?.remainingBalance?.status === "Paid" ? "green" : "red" }}>
                        {selectedBid?.remainingBalance?.status ?? "Unpaid"}
                      </span>],

                  ].map(([label, value], index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <div style={{ fontWeight: "bold", flex: 1 }}>{label}:</div>
                      <div style={{ flex: 1, textAlign: "right", color: "#444" }}>{value || "-"}</div>
                    </div>
                  ))}

                </div>
              </div>

              {/* Table Section */}
              <div className="view_model_table" style={{ padding: "0 20px" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead style={{ color: "white", backgroundColor: "#1976d2" }}>
                    <tr>
                      <td>Sr No.</td>
                      <td>Paid Amt Date</td>
                      <td>Paid Amt</td>
                      <td>Description</td>
                      <td>Total Paid Amt</td>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedBid.breakdown.length > 0 ? (
                      selectedBid.breakdown.map((item, idx) => (
                        <tr key={idx}>
                          <td style={{ padding: 8, textAlign: "center" }}>{idx + 1}</td>
                          <td style={{ padding: 8, textAlign: "center" }}>
                            {item.paidDate}
                          </td>
                          <td style={{ padding: 8, textAlign: "right" }}>{item.paidAmount} Rs.</td>
                          <td style={{ padding: 8, width: 300 }}>{item.description}</td>

                          {idx === 0 && (
                            <td
                              rowSpan={selectedBid.breakdown.length}
                              style={{
                                padding: 16,
                                textAlign: "center",
                                fontWeight: "bold",
                                verticalAlign: "middle",
                                minWidth: 150
                              }}
                            >
                              {selectedBid.breakdown
                                .reduce((sum, entry) => sum + Number(entry.paidAmount || 0), 0)
                                .toFixed(2)}{" "}
                              Rs.
                            </td>
                          )}

                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} style={{ padding: 8, textAlign: "center" }}>
                          No breakdown records
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <div style={{ textAlign: "center", margin: "5px" }}>
                  <button
                    style={{
                      padding: "5px 15px",
                      marginTop: "15px",
                      cursor: "pointer",
                      backgroundColor: "#1976d2",
                      color: "white",
                      border: "none",
                    }}
                    onClick={handleCloseModal}
                  >
                    Close
                  </button>
                </div>
              </div>
            </>
          )}
        </Box>
      </Modal>
{/* 
payment loader */}
      {showLoader && (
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
                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                    zIndex: 9999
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
                    <img src="/images/loader.gif" alt="Loading..." style={{ width: "100px", marginBottom: "10px" }} />
                    <p style={{ fontWeight: "500", fontSize: "20px" }}>Processing your payment... Please wait</p>
                  </div>
                </div>
              )}

      {/* check model */}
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
                        <p>Payment sent successfully</p>
                      </div>
                    </div>
                  </Box>
                </Modal>
    </>
  );
};

export default VendorPaymentHistory;
