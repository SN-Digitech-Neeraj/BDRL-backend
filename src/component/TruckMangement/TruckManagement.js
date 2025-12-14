
import React, { useState, useEffect } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";
import { Modal, Box, Typography, Button } from "@mui/material";
import { toast } from "react-toastify";
import { APIRequest, ApiUrl } from "../../utils/api";
import { RiTimelineView } from "react-icons/ri";
import { MdDelete, MdNotInterested, MdOutlineDownloadDone } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { FaDownload } from "react-icons/fa6";
import JSZip from "jszip";
import axios from "axios";

import { saveAs } from 'file-saver';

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
    ...style,

    width: "30%",
    height: "30%",
};


const TruckManagement = () => {
    const [truckData, setTruckData] = useState([]);
    const [selectedData, setSelectedData] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 10;

    const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
    };

    const [selectedImage, setSelectedImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [open1, setOpen1] = useState(false);
    const handleOpen1 = (data) => {
        setSelectedData(data);
        setOpen1(true);
        setSelectedImage(data?.rcPdf)
    }
    const handleClose1 = () => setOpen1(false);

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
    
    const fetchAllTrucks = () => {
        const user = JSON.parse(sessionStorage.getItem("data"));
        console.log("truck userinfo",user?.roleDetails);
        const config = {
            url: `${ApiUrl?.getAllTruck}`,
            method: "GET",
        };

        APIRequest(
            config,
            (res) => {
                if (res?.data) {
                    console.log("truck data",res.data);
                    console.log("res.datares.data", res.data);
                    setTruckData(res.data);
                }
            },
            (err) => console.error("Error fetching trucks:", err)
        );
    };


    const updateTruckStatus = (id, status) => {
        setIsLoading(true)
        const config = {
            url: ApiUrl?.updateTruck,
            method: "PUT",
            body: {
                truckId: id,
                status: status,
            }
        };

        APIRequest(config,
            (res) => {
                setIsLoading(false)
                toast.success(res?.message);
                fetchAllTrucks();
                handleClose1();
            },
            (err) => {
                setIsLoading(false);
                toast.error(err?.message);
                handleClose1();
            }
        );
    };

    const handleDownload = async () => {
        setIsLoading(true);

        const fileUrls = [
            selectedImage
        ].filter(Boolean);

        console.log("Files to download:", fileUrls);

        if (fileUrls.length === 0) {
            toast.error("No files to download.");
            setIsLoading(false);
            return;
        }

        // Ask the user for a folder name
        const folderName = prompt("Enter a name for the folder", "Truck image");
        if (!folderName) {
            toast.error("No folder name provided.");
            setIsLoading(false);
            return;
        }

        const zip = new JSZip();
        const fileNamesSet = new Set();

        try {
            const filePromises = fileUrls.map(async (fileUrl, index) => {
                console.log(fileUrl, "fileUrlfileUrl");

                try {
                    const response = await fetch(fileUrl);
                    console.log("response", response);

                    if (!response.ok) throw new Error(`Failed to fetch: ${fileUrl}`);
                    // 
                    const blob = await response.blob();

                    // Decode the entire URL first and extract the filename
                    let decodedUrl = decodeURIComponent(fileUrl);
                    console.log("decodedUrl", decodedUrl);

                    let fileName = decodedUrl.split("/").pop();
                    console.log("fileName", fileName);

                    // Ensure the filename is unique
                    while (fileNamesSet.has(fileName)) {
                        const ext = fileName.split(".").pop();
                        const baseName = fileName.replace(`.${ext}`, "");
                        fileName = `${baseName}_${index}.${ext}`;
                    }

                    fileNamesSet.add(fileName);
                    console.log(`Adding file: ${fileName}`);
                    zip.file(fileName, blob);
                } catch (error) {
                    console.error("Error downloading file:", error);
                    toast.error(`Error in downloading images`);
                }
            });

            console.log("filePromises", filePromises);

            await Promise.all(filePromises);

            // Generate ZIP and download
            const zipBlob = await zip.generateAsync({ type: "blob" });
            saveAs(zipBlob, `${folderName}.zip`);
            toast.success("Files have been downloaded as a ZIP file!");
        } catch (error) {
            console.error("ZIP generation failed:", error);
            toast.error("Failed to generate ZIP.");
        } finally {
            setIsLoading(false); // Ensure loading state is reset
        }
    };

    const deleteTruck = (e, _id) => {
        e.preventDefault();
        setIsLoading(true);

        let config = {
            url: `${ApiUrl?.deleteTruck}/${_id}`,
            method: "DELETE",
        };

        APIRequest(
            config,
            (res) => {
                setIsLoading(false);
                if (!res?.error) {
                    toast.success(res?.message);
                    handleClose3();
                    fetchAllTrucks();
                }
            },
            (err) => {
                setIsLoading(false);
                toast.error("Error deleting Truck: " + err?.message);
            }
        );
    };

    const [searchQuery, setSearchQuery] = useState({
        truckNumber: "",
    });

    const handleSearchChange = (e) => {
        const { name, value } = e.target;
        setSearchQuery((prev) => ({
            ...prev,
            [name]: value
        }));
        setCurrentPage(1);
    };

    const viewData = ["Pending", "Approved", "rejected"];
    const [selectedValue, setSelectedValue] = useState("Pending");

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("data"));
        console.log("truck userinfo",user?.roleDetails)
        fetchAllTrucks();
    }, []);

    const filteredData = truckData.filter(truck => {
    const statusMatch = truck.status?.toLowerCase() === selectedValue.toLowerCase();
    const truckNumber = searchQuery.truckNumber
        ? truck?.truckNumber?.toLowerCase().includes(searchQuery.truckNumber.toLowerCase())
        : true;

    return statusMatch && truckNumber;
    });
    
    console.log("All Trucks", truckData);
    console.log("Filtered Trucks", filteredData);
    console.log("Selected Status", selectedValue);


    // const totalPages = Math.ceil(filteredData.length / limit) || 1;

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedValue, searchQuery]);

    const paginatedData = filteredData.slice((currentPage - 1) * limit, currentPage * limit);

    console.log("paginatedData", paginatedData);

    return (
        <>
            <TitleChanger title="Truck Management" />
            <BreadCrumb pageTitle="Truck Management" />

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

            {/* view model present here  */}
            <div className="table_info">
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Vendor ID</th>
                            <th>Company Name</th>
                            <th>Truck Number</th>
                            <th>Driver Number</th>
                            <th>Vehicle Type</th>
                            {/* <th>Total Trucks</th> */}
                            <th>Truck Length</th>
                            <th>Status</th>
                            <th>View</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length > 0 ? (
                            paginatedData.map((truck, index) => (
                                <tr key={truck._id}>
                                    <td>{(currentPage - 1) * limit + index + 1}</td>
                                    <td>{truck?.vendorDetails?.userId}</td>
                                    <td>{truck?.vendorDetails?.companyName}</td>
                                    <td>{truck?.truckNumber}</td>
                                    <td>{truck?.driverNumber}</td>
                                    <td>{truck?.vehicleType}</td>
                                    <td>{truck?.truckLength}</td>
                                    <td>{truck?.status}</td>
                                    <td>
                                        <div className="actions">
                                            <div
                                                className="view"
                                                onClick={() => handleOpen1(truck)}
                                            >
                                                <RiTimelineView />
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="actions">
                                            <div
                                                className="delete"
                                                onClick={() => handleOpen3(truck?._id)}
                                            >
                                                <MdDelete />
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="13">No data available</td>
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

                {/* Pagination Controls */}
                {totalPages > 1 && (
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
                                    <div className="bid_submodala">Vendor ID</div>
                                    <div className="bid_submodalb">{selectedData?.vendorDetails?.userId}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Client Name</div>
                                    <div className="bid_submodalb">{`${selectedData?.responsibleStaff}`}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Company Name</div>
                                    <div className="bid_submodalb">
                                        {selectedData?.vendorDetails?.companyName}
                                    </div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Company Address</div>
                                    <div className="bid_submodalb">
                                        {selectedData?.vendorDetails?.companyAddress}
                                    </div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Contact no.</div>
                                    <div className="bid_submodalb">
                                        {selectedData?.vendorDetails?.mobileNo}
                                    </div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Email</div>
                                    <div className="bid_submodalb">{selectedData?.vendorDetails?.email}</div>
                                </div>
                                <div className="bid_submodalA">
                                    <div className="bid_submodala">Vendor Status</div>
                                    <div className="bid_submodalb">{selectedData?.vendorDetails?.status}</div>
                                </div>
                            </div>
                        </div>

                        <div className="view_mod">
                            <div className="actions">
                                <button
                                    className="Approve"
                                    onClick={() => {
                                        updateTruckStatus(selectedData?._id, "approved");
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
                                        updateTruckStatus(selectedData?._id, "rejected");
                                    }}
                                >
                                    <MdNotInterested />
                                    {isLoading ? "Denying..." : "Deny"}
                                </button>
                            </div>
                            <div className="actions">
                                <button
                                    className="download"
                                    onClick={handleDownload}
                                // onClick={handleDownloadAll}
                                >
                                    <FaDownload />
                                    Download
                                </button>
                            </div>
                        </div>

                        <div className="mainmodal_adhar">
                            <div className="modaling_adhaar">
                                <div className="modal_adhaar">
                                    <span>RC : </span>
                                </div>
                                <div>
                                    {" "}
                                    <img
                                        src={selectedData?.rcPdf}
                                        alt="img"
                                        height={"150px"}
                                        width={"200px"}
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </Box >
            </Modal >

            {/* delete confirmation handler */}
            <Modal open={open3} onClose={handleClose3} aria-labelledby="delete-modal-title">
                <Box sx={style3}>
                    <Typography id="delete-modal-title" variant="h6" gutterBottom sx={{ textAlign: "center" }}>
                        Are you sure?
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
                        Do you really want to delete this Truck? This action cannot be undone.
                    </Typography>
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                        <Button variant="contained" color="error" onClick={(e) => deleteTruck(e, deleteID)}>
                            Delete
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

export default TruckManagement;
