import React, { useState, useEffect } from "react";
import { Modal, Box, Button, Typography } from "@mui/material";
import { toast } from "react-toastify";
import { APIRequest, ApiUrl } from "../../utils/api";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import { RiDeleteBack2Fill, RiTimelineView, RiVerifiedBadgeFill } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { FcApproval } from "react-icons/fc";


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
    zIndex: "1100",
    height: "80%",
};

const style3 = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "30%",
    height: "30%",
    backgroundColor: "background.paper",
    border: "none",
    outline: "none",
    zIndex: "1100",
    borderRadius: "10px",
    overflow: "auto",
    boxShadow: 24,
    p: 4,
};

const BalancePayment = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [deleteID, setDeleteID] = useState("");
    const [open3, setOpen3] = useState(false);
    const handleOpen3 = (id) => {
        setOpen3(true);
        setDeleteID(id);
    };
    const handleClose3 = () => {
        setOpen3(false);
        setDeleteID("");
    }
    const [searchQuery, setSearchQuery] = useState({
        mobileNo: "",
        // driverNumber: "",
    });
    const [currentPage, setCurrentPage] = useState(1);
    // const [totalPages, setTotalPages] = useState(1);
    const [paymentData, setPaymentData] = useState([]);
    const limit = 10;

    const [selectedData, setSelectedData] = useState(null);
    const [open1, setOpen1] = useState(false);
    const handleOpen1 = (data) => {
        // console.log("setSelectedData", data);

        setSelectedData(data);
        setOpen1(true);
    }
    const handleClose1 = () => setOpen1(false);

    const fetchAllPayments = () => {
        const config = {
            url: ApiUrl?.getAdvancePayment,
            method: "GET",
        };

        APIRequest(
            config,
            (res) => {
                if (res?.data) {
                    // console.log("tenderidtenderid", res.data);
                    const filteredData = res?.data.filter((balance) => (balance?.remainingBalance !== undefined));
                    console.log("filteredData", filteredData)
                    setPaymentData(filteredData);
                }
            },
            (err) => {
                console.error("Error fetching payments:", err);
            }
        );
    };


    const updatePaymentStatus = (id, status) => {
        setIsLoading(true);

        const config = {
            url: ApiUrl?.updatePaymentBalanceStatus,
            method: "post",
            body: {
                "TakeBalanceId": id,
                "status": status// Paid
            }
        };

        APIRequest(config,
            (res) => {
                setIsLoading(false);
                console.log("updatePaymentStatus", res);
                toast.success(res?.message);
                handleClose3();
                fetchAllPayments();
            },
            (err) => {
                setIsLoading(false);
                console.error("Error updating payment status:", err);
                toast.error(err?.message);
            }
        )
    }


    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleSearchChange = (e) => {
        const { name, value } = e.target;
        setSearchQuery((prev) => ({
            ...prev,
            [name]: value
        }));
        setCurrentPage(1);
    };

    // const viewUser = ["Vendor Payment", "Client Payment"];
    // const [selectedUser, setSelectedUser] = useState("Vendor Payment");

    const viewData = ["Unpaid", "Paid"];
    const [selectedValue, setSelectedValue] = useState("Unpaid");

    const filteredData = paymentData.filter(payment => {
        const statusMatch = payment?.remainingBalance?.status.toLowerCase() === selectedValue.toLowerCase();

        const truckNumber = searchQuery.mobileNo
            ? payment?.vendorInfo?.mobileNo?.toString().toLowerCase().includes(searchQuery.mobileNo.toLowerCase())
            : true;

        // Uncomment and implement the driver number check if needed
        // const driverNumber = searchQuery.driverNumber
        //     ? payment?.driverNumber?.includes(searchQuery.driverNumber)
        //     : true;

        return statusMatch && truckNumber;
    });



    const totalPages = Math.ceil(filteredData.length / limit) || 1;

    // console.log("filteredData", totalPages);

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedValue, searchQuery]);

    const paginatedData = filteredData.slice((currentPage - 1) * limit, currentPage * limit);

    useEffect(() => {
        fetchAllPayments();
    }, [currentPage]);


    // console.log("paymentDatapaymentData", paginatedData);

    return (
        <>
            <TitleChanger title="Balance Payments" />
            <BreadCrumb pageTitle="Balance Payments" />

            {/* <div className="Usercreation_butt1">
                {viewUser?.map((value) => (
                    <button
                        className={`report_butt ${value === selectedUser ? "active" : ""}`}
                        onClick={() => setSelectedUser(value)}
                    >
                        {value}
                    </button>
                ))}
            </div> */}

            <div style={{ display: "flex", textAlign: "center", justifyContent: "space-between" }}>
                <div className="Usercreation_butt1">
                    {viewData.map((value) => (
                        <button
                            key={value}
                            className={`report_butt ${value === selectedValue ? "active" : ""}`}
                            onClick={() => {
                                setSelectedValue(value);
                                setCurrentPage(1);
                            }}
                        >
                            {value}
                        </button>
                    ))}

                </div>
                <div style={{ display: "flex", }}>
                    {/* <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}> */}
                    <div className="UserCreation_search" >
                        <input
                            style={{ width: "200px" }}
                            type="text"
                            name="mobileNo"
                            value={searchQuery?.mobileNo}
                            onChange={handleSearchChange}
                            placeholder="Search Vendor Contact"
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
            <div className="table_info">
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Tender ID</th>
                            <th>Balance Payment</th>
                            <th>Vendor Email</th>
                            <th>Vendor Contact</th>
                            <th>Platform Fee</th>
                            <th>Status </th>
                            <th>View</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData?.length > 0 ? (
                            paginatedData?.map((bid, index) => (
                                <tr key={bid?.remainingBalance?._id}>
                                    <td>{(currentPage - 1) * limit + index + 1}</td>
                                    <td>{bid?.queryDetails?.queryId}</td>
                                    <td>{bid?.remainingBalance?.remainingBalance}</td>
                                    <td>{bid?.vendorInfo?.email}</td>
                                    <td>{bid?.vendorInfo?.mobileNo}</td>
                                    <td>{bid?.platformFee}</td>
                                    <td>{bid?.remainingBalance?.status}</td>
                                    {/* <td>
                                        <div className="Bidsubmission">
                                            <button className="Bidsub_view1"
                                                onClick={() => handleOpen3(bid?.remainingBalance?._id)}
                                            >
                                                <i className="fa-regular fa-eye"></i> Approve
                                            </button>
                                        </div>
                                    </td> */}
                                    <td>
                                        <div className="actions">
                                            <div
                                                className="view"
                                                onClick={() => handleOpen1(bid)}
                                            >
                                                <RiTimelineView />
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="actions">
                                            <Button variant="outlined"
                                                onClick={() => handleOpen3(bid?.remainingBalance?._id)}
                                            >
                                                {bid?.remainingBalance?.status === "Unpaid" ? <FcApproval /> : <RiVerifiedBadgeFill />}
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">No payments available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {/* {totalItems > limit && totalPages > 1 && ( */}
                {totalPages > 0 && (
                    <div className="pagination">
                        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                            Previous
                        </button>
                        <span>
                            Page {currentPage} of {totalPages}
                        </span>
                        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                            Next
                        </button>
                    </div>
                )}
            </div>
            {/* 
            {
                selectedUser === "Vendor Payment" ? (
                    <>
                        <div style={{ display: "flex", textAlign: "center", justifyContent: "space-between" }}>
                            <div className="Usercreation_butt1">
                                {viewData.map((value) => (
                                    <button
                                        key={value}
                                        className={`report_butt ${value === selectedValue ? "active" : ""}`}
                                        onClick={() => {
                                            setSelectedValue(value);
                                            setCurrentPage(1);
                                        }}
                                    >
                                        {value}
                                    </button>
                                ))}

                            </div>
                            <div style={{ display: "flex", }}>
                                <div className="UserCreation_search" >
                                    <input
                                        style={{ width: "200px" }}
                                        type="text"
                                        name="mobileNo"
                                        value={searchQuery?.mobileNo}
                                        onChange={handleSearchChange}
                                        placeholder="Search Vendor Contact"
                                    />
                                </div>
                                
                            </div>
                        </div>
                        <div className="table_info">
                            <table>
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Tender ID</th>
                                        <th>Balance Payment</th>
                                        <th>Vendor Email</th>
                                        <th>Vendor Contact</th>
                                        <th>Platform Fee</th>
                                        <th>Status </th>
                                        <th>View</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedData?.length > 0 ? (
                                        paginatedData?.map((bid, index) => (
                                            <tr key={bid?.remainingBalance?._id}>
                                                <td>{(currentPage - 1) * limit + index + 1}</td>
                                                <td>{bid?.queryDetails?.queryId}</td>
                                                <td>{bid?.remainingBalance?.remainingBalance}</td>
                                                <td>{bid?.vendorInfo?.email}</td>
                                                <td>{bid?.vendorInfo?.mobileNo}</td>
                                                <td>{bid?.platformFee}</td>
                                                <td>{bid?.remainingBalance?.status}</td>
                                               
                                                <td>
                                                    <div className="actions">
                                                        <div
                                                            className="view"
                                                            onClick={() => handleOpen1(bid)}
                                                        >
                                                            <RiTimelineView />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="actions">
                                                        <Button variant="outlined"
                                                            onClick={() => handleOpen3(bid?.remainingBalance?._id)}
                                                        >
                                                            {bid?.remainingBalance?.status === "Unpaid" ? <RiDeleteBack2Fill color="red" /> : <RiVerifiedBadgeFill />}
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4">No payments available</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            {totalPages > 0 && (
                                <div className="pagination">
                                    <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                                        Previous
                                    </button>
                                    <span>
                                        Page {currentPage} of {totalPages}
                                    </span>
                                    <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                                        Next
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        <div style={{ display: "flex", textAlign: "center", justifyContent: "space-between" }}>
                            <div className="Usercreation_butt1">
                                {viewData.map((value) => (
                                    <button
                                        key={value}
                                        className={`report_butt ${value === selectedValue ? "active" : ""}`}
                                        onClick={() => {
                                            setSelectedValue(value);
                                            setCurrentPage(1);
                                        }}
                                    >
                                        {value}
                                    </button>
                                ))}

                            </div>
                            <div style={{ display: "flex", }}>
                                <div className="UserCreation_search" >
                                    <input
                                        style={{ width: "200px" }}
                                        type="text"
                                        name="mobileNo"
                                        value={searchQuery?.mobileNo}
                                        onChange={handleSearchChange}
                                        placeholder="Search Vendor Contact"
                                    />
                                </div>
                                
                            </div>
                        </div>
                        <div className="table_info">
                            <table>
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Tender ID</th>
                                        <th>Balance Payment</th>
                                        <th>Vendor Email</th>
                                        <th>Vendor Contact</th>
                                        <th>Platform Fee</th>
                                        <th>Status </th>
                                        <th>View</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedData?.length > 0 ? (
                                        paginatedData?.map((bid, index) => (
                                            <tr key={bid?.remainingBalance?._id}>
                                                <td>{(currentPage - 1) * limit + index + 1}</td>
                                                <td>{bid?.queryDetails?.queryId}</td>
                                                <td>{bid?.remainingBalance?.remainingBalance}</td>
                                                <td>{bid?.vendorInfo?.email}</td>
                                                <td>{bid?.vendorInfo?.mobileNo}</td>
                                                <td>{bid?.platformFee}</td>
                                                <td>{bid?.remainingBalance?.status}</td>
                                                
                                                <td>
                                                    <div className="actions">
                                                        <div
                                                            className="view"
                                                            onClick={() => handleOpen1(bid)}
                                                        >
                                                            <RiTimelineView />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="actions">
                                                        <Button variant="outlined"
                                                            onClick={() => handleOpen3(bid?.remainingBalance?._id)}
                                                        >
                                                            {bid?.remainingBalance?.status === "Unpaid" ? <RiDeleteBack2Fill color="red" /> : <RiVerifiedBadgeFill />}
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4">No payments available</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            {totalPages > 0 && (
                                <div className="pagination">
                                    <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                                        Previous
                                    </button>
                                    <span>
                                        Page {currentPage} of {totalPages}
                                    </span>
                                    <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                                        Next
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                )
            } */}



            {/* view Advance payment details */}
            <Modal
                open={open1}
                onClose={handleClose1}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <div className="Bid_Submission_modal">
                        <div className="useroverview_modal">
                            <span onClick={handleClose1}>
                                <RxCross1 />
                            </span>
                        </div>
                        <div className="main_userview">
                            <div className="user_overveiwmodal1">
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Advance in %</div>
                                    <div className="bid_submodalb">{selectedData?.takeAdvance}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Advance Amount</div>
                                    <div className="bid_submodalb">{`${selectedData?.advancePayment}`}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Status</div>
                                    <div className="bid_submodalb">
                                        {selectedData?.status}
                                    </div>
                                </div>
                                <hr />
                                <h4>Vendor information</h4>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Company Name</div>
                                    <div className="bid_submodalb">
                                        {selectedData?.vendorInfo?.companyName}
                                    </div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Contact no.</div>
                                    <div className="bid_submodalb">
                                        {selectedData?.vendorInfo?.mobileNo}
                                    </div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Email</div>
                                    <div className="bid_submodalb">{selectedData?.vendorInfo?.email}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Company Type</div>
                                    <div className="bid_submodalb">{selectedData?.vendorInfo?.companytype}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Bank Name</div>
                                    <div className="bid_submodalb">{selectedData?.vendorInfo?.bankDetails?.bankName}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">AccountNumber</div>
                                    <div className="bid_submodalb">{selectedData?.vendorInfo?.bankDetails?.accountNumber}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">IFC Code</div>
                                    <div className="bid_submodalb">{selectedData?.vendorInfo?.bankDetails?.IFC}</div>
                                </div>
                                <hr />
                                <h4>Client Details</h4>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Client Name</div>
                                    <div className="bid_submodalb">{selectedData?.queryDetails?.clientName}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Client Company</div>
                                    <div className="bid_submodalb">{selectedData?.queryDetails?.company}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Client Mobile</div>
                                    <div className="bid_submodalb">{selectedData?.queryDetails?.clientMobile}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Total Query Budget</div>
                                    <div className="bid_submodalb">{selectedData?.queryDetails?.budget}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">advance from Client</div>
                                    <div className="bid_submodalb">{selectedData?.queryDetails?.advanceClient}</div>
                                </div>
                            </div>
                        </div>

                        <div className="view_mod">
                            {/* <div className="actions">
                                <button
                                    className="Approve"
                                    onClick={() => {
                                        updateTruckStatus(selectedData?._id, "approved");
                                    }}
                                >
                                    <MdOutlineDownloadDone />
                                    {isLoading ? "Approving..." : "Approve"}
                                </button>
                            </div> */}
                            {/* <div className="actions">
                                <button
                                    className="Deny"
                                    onClick={() => {
                                        updateTruckStatus(selectedData?._id, "rejected");
                                    }}
                                >
                                    <MdNotInterested />
                                    {isLoading ? "Denying..." : "Deny"}
                                </button>
                            </div> */}
                            {/* <div className="actions">
                                <button
                                    className="download"
                                    onClick={handleDownload}
                                >
                                    <FaDownload />
                                    Download
                                </button>
                            </div> */}
                        </div>

                        {/* <div className="mainmodal_adhar">
                            <div className="modaling_adhaar">
                                <div className="modal_adhaar">
                                    <span>RC : </span>
                                </div>
                                <div>
                                    {" "}
                                    <img
                                        src={selectedData?.vendorDetails?.rcPdf}
                                        alt="img"
                                        height={"150px"}
                                        width={"200px"}
                                    />
                                </div>
                            </div>

                        </div> */}
                    </div>
                </Box >
            </Modal >

            {/* confirmation handler */}
            <Modal open={open3} onClose={handleClose3} aria-labelledby="delete-modal-title">
                <Box sx={style3}>
                    <Typography id="delete-modal-title" variant="h6" gutterBottom sx={{ textAlign: "center" }}>
                        Are you sure?
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
                        Do you really want to Approve this item? This action cannot be undone.
                    </Typography>
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                        <Button variant="contained" color="error"
                            onClick={() => updatePaymentStatus(deleteID, "Paid")}
                        >
                            {isLoading ? "Approving..." : "Approve"}
                        </Button>
                        <Button variant="outlined" onClick={handleClose3}>
                            Cancel
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </>
    );
};

export default BalancePayment;
