import React, { useState, useEffect } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import { Modal, Box, Button } from "@mui/material";
import { APIRequest, ApiUrl } from "../../utils/api";
import { RiDeleteBack2Fill, RiVerifiedBadgeFill } from "react-icons/ri";

const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 360,
    height: 240,
    backgroundColor: "background.paper",
    border: "none",
    outline: "none",
    borderRadius: "10px",
    boxShadow: 24,
    p: 4,
};

const CompleteTrip = () => {
    const [data, setData] = useState([]);
    const [open, setOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const limit = 10;

    const getAllBids = () => {
        const config = {
            url: ApiUrl?.getallQuotation,
            method: "GET",
        };
        APIRequest(
            config,
            (res) => {
                if (!res.error) {
                    console.log("PODReceipt", res?.data);
                    const filteredData = res?.data.filter(bid =>

                        // (bid?.queryDetails?.imageLR ?? false) &&
                        // (bid?.queryDetails?.LRApproval === "Approve" ?? false) &&

                        // (bid?.queryDetails?.imagePOD ?? false) &&
                        (bid?.queryDetails?.PODApproval === "Approve" ?? false) &&

                        (bid?.advancesDetails?.status === "Paid" ?? false) &&

                        (bid?.remainingBalance?.status === "Paid" ?? false)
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

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const handleCloseBid = () => setOpen(false);


    const handleSearchChange = (e) => {
        const { name, value } = e.target;
        setSearchQuery((prev) => ({
            ...prev,
            [name]: value
        }));
        setCurrentPage(1);
    };

    const [searchQuery, setSearchQuery] = useState({
        truckNumber: "",
        // driverNumber: "",
    });

    console.log("dadtaaads", data);

    const filteredData = data.filter(truck => {
        const truckNumber = searchQuery.truckNumber
            ? truck?.contactDetails?.truckNumber?.toLowerCase().includes(searchQuery.truckNumber.toLowerCase())
            : true;
        // const driverNumber = searchQuery.driverNumber
        //     ? truck?.driverNumber?.includes(searchQuery.driverNumber)
        //     : true;

        return truckNumber;
        //  && driverNumber;
    });

    const totalPages = Math.ceil(filteredData.length / limit) || 1;



    const paginatedData = filteredData.slice((currentPage - 1) * limit, currentPage * limit);

    console.log("paginatedData", paginatedData);
    useEffect(() => {
        getAllBids();
    }, [])

    return (
        <>
            <TitleChanger title="Complete Trips" />
            <BreadCrumb pageTitle="Complete Trips" />
            <div style={{ display: "flex", textAlign: "center", justifyContent: "end" }}>
                {/* <div className="Usercreation_butt1">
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

                </div> */}
                <div style={{ display: "flex", }}>
                    {/* <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}> */}
                    <div className="UserCreation_search" >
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
            <div className="table_info">
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Tender ID</th>
                            <th>Trip</th>
                            <th>Branch </th>
                            <th>Client Name </th>
                            <th>Client Company </th>
                            <th>vendor Name </th>
                            <th>vendor Company </th>
                            <th>Driver Contact </th>
                            <th>Truck Number </th>
                            <th>Advance </th>
                            <th>Balance </th>
                            {/* <th>Total Payment</th>
                            <th>Payment Mode</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length > 0 ? (
                            paginatedData.map((bid, index) => (
                                <tr key={bid._id}>
                                    <td>{(currentPage - 1) * limit + index + 1}</td>
                                    <td>{bid?.queryDetails?.queryId}</td>
                                    <td>{`${bid?.queryDetails?.pickup?.location}/${bid?.queryDetails?.drop?.location}`}</td>
                                    <td>{bid?.queryDetails?.branchName}</td>
                                    <td>{bid?.queryDetails?.clientName}</td>
                                    <td>{bid?.queryDetails?.company}</td>
                                    <td>{bid?.vendorDetails?.responsibleStaff}</td>
                                    <td>{bid?.vendorDetails?.companyName}</td>
                                    <td>{bid?.contactDetails?.driverContact}</td>
                                    <td>{bid?.contactDetails?.truckNumber}</td>
                                    <td>
                                        {bid?.advancesDetails.status}
                                        {/* <div className="actions">
                                            <Button variant="outlined" >
                                                {bid?.advancesDetails.status === "Unpaid" ? <RiDeleteBack2Fill color="red" /> : <RiVerifiedBadgeFill />}

                                            </Button>
                                        </div> */}
                                    </td>
                                    <td>
                                        {bid?.remainingBalance.status}
                                        {/* <div className="actions">
                                            <Button variant="outlined" >
                                                {bid?.remainingBalance.status === "Unpaid" ? <RiDeleteBack2Fill color="red" /> : <RiVerifiedBadgeFill />}

                                            </Button>
                                        </div> */}
                                    </td>
                                    {/* <td>{bid?.balancePayment}</td>
                                    <td>{bid?.totalPayment}</td>
                                    <td>{bid?.paymentMode}</td> */}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8">No payments available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {/* {totalItems > limit && totalPages > 1 && ( */}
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
                {/* )} */}
            </div>

            {/* Modal for closing bid */}
            <Modal open={open} onClose={handleCloseBid}>
                <Box sx={modalStyle}>
                    <h3>Close Bid</h3>
                    <p>Are you sure you want to close this bid?</p>
                    <button onClick={handleCloseBid}>Confirm</button>
                </Box>
            </Modal>
        </>
    );
};

export default CompleteTrip;
