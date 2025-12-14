import React, { useState, useEffect } from "react";
import { Modal, Box, Button } from "@mui/material";
import { MdEdit, MdNotInterested, MdOutlineDownloadDone } from "react-icons/md";
import { toast } from "react-toastify";
import { APIRequest, ApiUrl } from "../../utils/api";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";
import { RiTimelineView } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { FaDownload } from "react-icons/fa";
import * as JSZip from "jszip";
import { saveAs } from "file-saver";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  height: "90%",
  backgroundColor: "background.paper",
  boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
  p: 4,
  border: "none !important",
  outline: "none",
  overflow: "auto",
  scrollbarWidth: "none",
  overflow: "auto",
  zIndex: "1100",
  borderRadius: "10px",
};
const style2 = {
  ...style,
  width: "30%",
  height: "60%",
};

const LoadReceipt = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 10;
  const [isLoading, setIsLoading] = useState(false); // Loading state for deletion

  const [selectedData, setSelectedData] = useState(null);
  const [loadingCharges, setLoadingCharges] = useState("");

  const [charges, setCharges] = useState({
    queryId: "",
    loadingCharge: "",
    otherCharge: "",
    advanceCharge: "",
  });
  const [open1, setOpen1] = useState(false);
  const handleOpen1 = (data) => {
    setSelectedData(data);
    setOpen1(true);
  };
  const handleClose1 = () => setOpen1(false);

  const [open, setOpen] = useState(false);
  const handleOpen = (data) => {
    setCharges({
      queryId: data?.queryDetails._id || "",
      loadingCharge: data?.memoInvoice?.loadingCharge || "",
      otherCharge: data?.memoInvoice?.otherCharge || "",
      advanceCharge: data?.memoInvoice?.advanceCharge || "",
    });
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  const getAllBids = () => {
    const config = {
      url: ApiUrl?.getallQuotation,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          console.log("loadReceipt", res?.data);

          const filteredData = res?.data.filter(
            (bid) => bid?.queryDetails?.imageLR ?? false
          );
          console.log("filteredData", filteredData);

          setData(filteredData);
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
  const handlerUpdateStatus = (vendorId, lrApproval) => {
    const config = {
      url: ApiUrl?.updateLrStatus,
      method: "put",
      body: {
        queryId: vendorId,
        LRApproval: lrApproval,
      },
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          toast.success(res.message);
          handleClose1();
          getAllBids();
        } else {
          toast.error(res.message);
        }
      },
      (error) => {
        toast.error(error.message);
      }
    );
  };

  const onSubmitLoadingCharges = (e, vendorId, loadingCharges) => {
    e.preventDefault();

    const config = {
      url: ApiUrl?.updateLoadingCharge,
      method: "put",
      body: {
        queryId: vendorId,
        loadingCharge: loadingCharges,
      },
    };

    setIsLoading(true);
    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        setLoadingCharges("");
        if (!res.error) {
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
  const LRhandleDownload = (e) => {
    e.preventDefault();
    console.log("changes", charges);
    setShowLoader(true);
    setIsLoading(true);
    const config = {
      url: ApiUrl?.downloadLR,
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
              // Create a temporary link element
              const link = document.createElement("a");
              const url = window.URL.createObjectURL(blob); // Create an object URL for the blob
              link.href = url;

              // Optionally, set the filename for download
              link.download = pdfUrl.split("/").pop();

              // Trigger the click event to start the download
              link.click();

              window.URL.revokeObjectURL(url);
              handleClose();
              setIsLoading(false);
              setShowLoader(false);
            })
            .catch((error) => {
              setIsLoading(false);
              setShowLoader(false);
              console.error("Error fetching the PDF file:", error);
              toast.error("Failed to download the memo.");
            });
          setCharges({
            queryId: "",
            loadingCharge: "",
            otherCharge: "",
            advanceCharge: "",
          });
        } else {
          setIsLoading(false);
          setShowLoader(false);
          console.error("Error fetching bids:", res.message);
          toast.error(res.message);
        }
      },
      (error) => {
        setIsLoading(false);
        setShowLoader(false);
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
      truck?.queryDetails?.LRApproval.toLowerCase() ===
      selectedValue.toLowerCase();
    const truckNumber = searchQuery.truckNumber
      ? truck?.contactDetails?.truckNumber
          ?.toLowerCase()
          .includes(searchQuery.truckNumber.toLowerCase())
      : true;

    return statusMatch && truckNumber;
  });

  const totalPages = Math.ceil(filteredData.length / limit) || 1;

  const paginatedData = filteredData.slice(
    (currentPage - 1) * limit,
    currentPage * limit
  );

  console.log("paginatedData", paginatedData);

  const handleLoadingCharge = (e) => {
    setLoadingCharges(e.target.value);
  };

  console.log("loadingCharges", loadingCharges);

  useEffect(() => {
    if (selectedData && data.length > 0) {
      const updatedData = data.find((bid) => bid._id === selectedData._id);
      if (updatedData) {
        setSelectedData(updatedData);
      }
    }
  }, [data, selectedData]);

  useEffect(() => {
    getAllBids();
  }, [currentPage]);

  useEffect(() => {
    getAllBids();

    return () => {
      getAllBids();
    };
  }, [currentPage]);

  const [showLoader, setShowLoader] = useState(false);  
  

  return (
    <>
      <TitleChanger title="Load Receipt (LR) " />
      <BreadCrumb pageTitle="Load Receipt (LR) " />
      {/* <h2>{`Load Receipt (LR) List `}</h2> */}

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
              placeholder="Search by truckNumber"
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
              {/* <th>Client Company</th> */}
              <th>Trip</th>
              <th>Tender Category</th>
              <th>{`Trip Budget (Rs.)`}</th>
              <th>{`Received Bids (Rs.)`}</th>
              {/* <th>Expiry date/time</th> */}
              <th>LR Status</th>
              <th>View</th>
              <th>
                Bill
                <FaDownload />
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((bid, index) => (
                <tr key={bid._id}>
                  <td>{(currentPage - 1) * limit + index + 1}.</td>
                  <td>{bid?.queryDetails?.queryId}</td>
                  <td>{bid?.contactDetails?.truckNumber}</td>
                  <td>{`${bid?.queryDetails?.pickup?.location} To ${bid?.queryDetails?.drop?.location}`}</td>
                  <td>{bid?.materialCategory}</td>
                  <td>{bid?.queryDetails?.budget}</td>
                  <td>{bid?.amount}</td>
                  {/* <td>
                                        {new Date(bid?.queryDetails?.expiryTime)
                                            .toLocaleString('en-IN', {
                                                day: '2-digit',
                                                month: '2-digit',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                second: '2-digit',
                                                hour12: false, // 24-hour format
                                            })}
                                    </td> */}

                  <td>{bid?.queryDetails?.LRApproval}</td>
                  <td>
                    <div className="actions">
                      <div className="view" onClick={() => handleOpen1(bid)}>
                        <RiTimelineView />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="delete" onClick={() => handleOpen(bid)}>
                      <FaDownload />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10">No Loading data available</td>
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
        <Box sx={style}>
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
                  <div className="bid_submodala">Vendor ID</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.userId}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Vendor Name</div>
                  <div className="bid_submodalb">{`${selectedData?.vendorDetails?.responsibleStaff}`}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Name</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.companyName}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Type</div>
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.companytype}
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
                  <div className="bid_submodalb">
                    {selectedData?.vendorDetails?.email}
                  </div>
                </div>
              </div>
              <div className="user_overveiwmodal1">
                <h4>Client Details</h4>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client ID</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.clientId}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client Name</div>
                  <div className="bid_submodalb">{`${selectedData?.queryDetails?.clientName}`}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Name</div>
                  <div className="bid_submodalb">
                    {selectedData?.queryDetails?.company}
                  </div>
                </div>

                {/* <div className="bid_submodalA">
                  <div className="bid_submodala">Client Contact</div>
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
                  <div className="bid_submodala">Truck Number </div>
                  <div className="bid_submodalb">
                    {selectedData?.contactDetails?.truckNumber}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Driver Contact </div>
                  <div className="bid_submodalb">
                    {selectedData?.contactDetails?.driverContact}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Loading Charges</div>
                  <div className="bid_submodalb loading_charges">
                    <div>{selectedData?.queryDetails?.loadingCharge} Rs.</div>
                    <div>
                      <input
                        type="Number"
                        name="loadingCharge"
                        placeholder="Enter Loading Charges"
                        value={loadingCharges}
                        onChange={handleLoadingCharge}
                      />
                    </div>
                    <button
                      onClick={(e) =>
                        onSubmitLoadingCharges(
                          e,
                          selectedData?.queryDetails?._id,
                          loadingCharges
                        )
                      }
                    >
                      {isLoading ? "Updating..." : "Update Charges"}
                    </button>
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Other Charge LR</div>
                  <div className="bid_submodalb">{`${selectedData?.queryDetails?.otherChargeLR}`} Rs.</div>
                </div>
              </div>
            </div>

            <div className="view_mod">
              <div className="actions">
                <button
                  className="Approve"
                  onClick={() =>
                    handlerUpdateStatus(
                      selectedData?.queryDetails?._id,
                      "Approve"
                    )
                  }
                >
                  <MdOutlineDownloadDone />
                  {isLoading ? "Approving..." : "Approve"}
                </button>
              </div>
              <div className="actions">
                <button
                  className="Deny"
                  onClick={() =>
                    handlerUpdateStatus(
                      selectedData?.queryDetails?._id,
                      "Reject"
                    )
                  }
                >
                  <MdNotInterested />
                  {isLoading ? "Denying..." : "Deny"}
                </button>
              </div>
              <div className="actions">
                <button
                  className="download"
                  onClick={(e) =>
                    handleDownload(e, selectedData?.queryDetails?.imageLR)
                  }
                >
                  <FaDownload />
                  Download
                </button>
              </div>
              {/* <a
                href={selectedData?.queryDetails?.imageLR}
                download="image.jpg"
              >
                Download Image
              </a> */}
            </div>

            <div className="mainmodal_adhar">
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>{`Loading Receipt (LR)`}</span>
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
                    src={selectedData?.queryDetails?.imageLR}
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

      {/* Downloade modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style2}>
          <div className="main-client">
            <form onSubmit={LRhandleDownload}>
              <div className="subclient1">
                <h3>LR Details</h3>
                <strong onClick={handleClose}>
                  <RxCross1 />
                </strong>
              </div>
              <div className="subclient2">
                <div className="subclient21">
                  <label>Loading Charge</label>
                  <input
                    type="text"
                    placeholder="Enter loading Charge"
                    value={charges?.loadingCharge || ""}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        loadingCharge: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>Other Charge</label>
                  <input
                    type="text"
                    placeholder="Enter otherCharge changes"
                    value={charges?.otherCharge || ""}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        otherCharge: e.target.value,
                      }))
                    }
                  />
                </div>
                <div className="subclient21">
                  <label>Advance Charge</label>
                  <input
                    type="text"
                    placeholder="Enter advance Charge "
                    value={charges?.advanceCharge || ""}
                    onChange={(e) =>
                      setCharges((prev) => ({
                        ...prev,
                        advanceCharge: e.target.value,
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
                  <Button variant="outlined" onClick={handleClose}>
                    Cancel
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </Box>
      </Modal>

                    {/* download loader */}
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
                    <p style={{ fontWeight: "500", fontSize: "20px" }}>Load Receipt downloading... Please wait</p>
                  </div>
                </div>
              )}
    </>
  );
};

export default LoadReceipt;
