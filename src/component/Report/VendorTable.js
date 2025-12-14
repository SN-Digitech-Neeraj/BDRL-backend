
import React, { useState, useEffect } from "react";
import { MdDelete, MdNotInterested, MdOutlineDownloadDone } from "react-icons/md";
import { RiTimelineView } from "react-icons/ri";
import { Modal, Box, Typography, Button } from "@mui/material";
import { toast } from "react-toastify";
import { APIRequest, ApiUrl } from "../../utils/api";
import { RxCross1 } from "react-icons/rx";


const VendorTable = () => {
    
    const style = {
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "50%",
            backgroundColor: "background.paper",
            boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
            p: 4,
            border: "none !important",
            borderRadius: "10px",
            outline: "none",
            overflow: "auto",
            scrollbarWidth: "none",
            // zIndex: "1100",
            height: "75%",
        };
    
        const [currentPage, setCurrentPage] = useState(1);
        const [totalPages, setTotalPages] = useState(1);
        const [totalItems, setTotalItems] = useState(0);
        const [paymentData, setPaymentData] = useState([]);
        const [selectedBid, setSelectedBid] = useState(null);
    
        const limit=10;
        const fetchAllPayments = () => {
            const config = {
              url: ApiUrl?.getVendorPayment,
              method: "GET",
            };
        
            APIRequest(
              config,
              (res) => {
    
                if (res?.data) {
                  console.log("vendor report:",res?.data);
                  setPaymentData(res.data);
                  const totalCount = res.data.totalCount || 1;
                  console.log("all vendor report data:",totalCount);
                  setTotalItems(totalCount);
                  setTotalPages(Math.ceil(totalCount / limit));
                }
              },
              (err) => console.error("Error fetching payments:", err)
            );
          };

            const handlePageChange = (newPage) => {
            if (newPage > 0 && newPage <= totalPages) {
              setCurrentPage(newPage);
            }
            };
    
            const handleIconClick = (bid) => {
                console.log("view vendor report:",bid);
                setSelectedBid(bid);
                setOpen1(true);
            };
    
        const [open1, setOpen1] = useState(false);
        const handleClose1 = () => setOpen1(false);
    
        useEffect(() => {
            fetchAllPayments();
          }, [currentPage]); 
          
        const [showLoader, setShowLoader] = useState(false);
          useEffect(() => {
            if (open1) {
              setShowLoader(true); 
              const timer = setTimeout(() => {
                setShowLoader(false); 
              }, 1000);
        
              return () => clearTimeout(timer); 
            }
          }, [open1]);

    return (
        <div>
            <div className="table_info">
            <table>
                <thead>
                <tr>
                    <th>S. No</th>
                    <th>Bid Date</th>
                    <th>Vendor Name</th>
                    <th>Trip</th>
                    <th>BID Amount</th>
                    <th>View</th>
                </tr>
                </thead>
                <tbody>
                    {paymentData.length > 0 ? (
                                        paymentData.map((bid, index) => (
                                        <tr key={bid._id}>
                                        <td>{(currentPage - 1) * limit + index + 1}</td>
                                        <td>{new Date(bid?.queryDetails?.createdAt).toLocaleDateString('en-US', {
                                          year: 'numeric',
                                          month: 'long',
                                          day: 'numeric',
                                        })}</td>
                                        <td>{bid?.vendorName}</td>
                                        <td>{bid?.trip}</td>
                                        <td>{bid?.amount}</td>
                                        <td><div className="actions">
                                            <div className="view" onClick={() => handleIconClick(bid)}>
                                                <RiTimelineView />
                                            </div>
                                            </div>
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


            <Modal open={open1} onClose={handleClose1} aria-labelledby="modal-modal-title" aria-describedby="modal-modal-description">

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
                          backgroundColor: "rgba(255, 255, 255, 0.7)",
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
            <Box sx={style}>
                {selectedBid && (
                <div className="Bid_Submission_modal">
                    <div className="useroverview_modal">
                    <span onClick={handleClose1}>
                        <RxCross1 />
                    </span>
                    </div>

                    <h2 style={{ textAlign: "center", marginTop: "-20px" }}>Vendor View</h2>

                    <div className="main_userview" style={{ display: 'flex', justifyContent: 'center', marginTop: "10px", borderBottom: "none" }}>
                    <div className="user_overveiwmodal1" style={{ borderBottom: "none" }}>

                        {/* Charges */}
                        {/* {[
                        { label: "Loading Charge", value: selectedBid?.queryDetails?.loadingCharge },
                        { label: "Unloading Charge", value: selectedBid?.queryDetails?.unloadingCharge },
                        { label: "Detention Charge", value: selectedBid?.queryDetails?.dentationCharge},
                        { label: "Other Charge", value: selectedBid?.queryDetails?.otherCharge},
                        { label: "Platform Fee", value: selectedBid?.advancesDetails?.platformFee },
                        { label: "TDS Amount", value: selectedBid?.queryDetails?.TDS },
                        ].map((item, idx) => (
                        <div key={idx} className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            {item.label}
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            {item.value} Rs.
                            </div>
                        </div>
                        ))} */}

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Bid Amount
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            {selectedBid?.amount} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Loading Charge
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            + {selectedBid?.queryDetails?.loadingCharge} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Unloading Charge
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            + {selectedBid?.queryDetails?.unloadingCharge} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Detention Charge
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            + {selectedBid?.queryDetails?.dentationCharge} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Other Charge POD
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            + {selectedBid?.queryDetails?.otherCharge} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Other Charge LR
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            + {selectedBid?.queryDetails?.otherChargeLR} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Late POD Deduction
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            - {selectedBid?.queryDetails?.latePODDeduction} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            Platform Fee
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            - {selectedBid?.advancesDetails?.platformFee} Rs.
                            </div>
                        </div>

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                            <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "15px", color: "black", flex: 1, textAlign: 'left' }}>
                            TDS Amount
                            </div>
                            <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "500" }}>
                            - {selectedBid?.queryDetails?.TDS} Rs.
                            </div>
                        </div>

                        {/* Payment Status */}
                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                        <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "17px", color: "black", flex: 1, textAlign: 'left' }}>
                            Payment Status
                        </div>
                        <div className="bid_submodalb" style={{
                            flex: 1,
                            textAlign: 'right',
                            fontWeight: '600',
                            color: selectedBid?.paymentStatus === "Payment is pending" ? "red" : "green"
                        }}>
                            {selectedBid?.paymentStatus}
                        </div>
                        </div>


                        <hr style={{ margin: "10px 0" }} />

                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0' }}>
                        <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "18px", color: "#1976d2", flex: 1, textAlign: 'left' }}>
                            Total Amount
                        </div>
                        <div className="bid_submodalb" style={{ flex: 1, color: "#1976d2", textAlign: 'right', fontWeight: "600", fontSize: "15px" }}>
                            {selectedBid?.grandTotal} Rs.
                        </div>
                        </div>

                        
                        {/* Remaining Amount */}
                        <div className="bid_submodalA" style={{ display: 'flex', justifyContent: 'space-between', padding: '1px 0', borderBottom: "none" }}>
                        <div className="bid_submodala" style={{ fontWeight: 'bold', fontSize: "17px", color: "black", flex: 1, textAlign: 'left' }}>
                            Remaining Amount
                        </div>
                        <div className="bid_submodalb" style={{ flex: 1, textAlign: 'right', fontWeight: "800" }}>
                            {selectedBid?.totalRemainingAmount} Rs.
                        </div>
                        </div>

                    </div>
                    </div>
                </div>
                )}
            </Box>
                   )}
            </Modal>
        </div>                    
    );
  };

  export default VendorTable;
  