import React, { useState, useEffect, useMemo } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";
import { FiEdit } from "react-icons/fi";
import { Button, Modal, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
// import Model from "../Modal/Modal";
import { MdOutlineDownloadDone } from "react-icons/md";
import { MdNotInterested } from "react-icons/md";
import { toast } from "react-toastify";
import { APIRequest, ApiUrl } from "../../utils/api";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  height: "97%",
  backgroundColor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
  // overflow: "hidden",
  overflowY: "scroll",
};

const style2 = {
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

// const style3 = {
//   ...style,
//   width: "30%",
//   height: "30%",
//   zIndex: "1100",
//   borderRadius: "10px",
//   boxShadow: 24,
//   p: 4,
// };

const BidSubmissions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingClient, setLoadingClient] = useState(false);
  const [open, setOpen] = useState(false);
  // const [open1, setOpen1] = useState(false);
  // const [open2, setOpen2] = useState(false);

  const [selectedBid, setSelectedBid] = useState({});
  const [selectedQuotation, setSelectedQuotation] = useState({});
  const limit = 10;

  const [searchQuery, setSearchQuery] = useState({
    company: "",
    queryId: "",
  });
  const [searchQuatQuery, setSearchQuatQuery] = useState({
    company: "",
    responsibleStaffContact: "",
  });

  const viewQuat = ["Pending", "Confirmed", "Rejected"];
  const [selectedQuat, setSelectedQuat] = useState("Pending");

  const [quotations, setQuotations] = useState([]);
  const [data, setData] = useState([]);

  const [id, setId] = useState("");
  const [amount, setAmount] = useState("");
  // const [showButton, setShowButton] = useState({});

  // const [Invoice, setInvoice] = useState('');
  const [openView, setOpenView] = useState(false);

  const [budget, setBudget] = useState("");

  const handleOpen = (quat) => {
    setOpenView(true);
    setId(quat?._id);
  };
  const handleClose = () => setOpenView(false);

  // const [deleteID, setDeleteID] = useState(null);
  // const [open3, setOpen3] = useState(false);
  // const handleOpen3 = (id) => {
  //   setOpen3(true);
  //   setDeleteID(id);
  // };
  // const handleClose3 = () => {
  //   setOpen3(false);
  //   setDeleteID(null);
  // }

  const getAllBids = () => {
    const config = {
      url: ApiUrl?.getAllQuery,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          console.log("getAll Bids data", res?.data);
          setData(res?.data || []);
        } else {
          console.error("Error fetching bids:", res.message);
        }
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching bids:", error);
      }
    );
  };

  const getAllQuotation = () => {
    const config = {
      url: ApiUrl?.getallQuotation,
      method: "get",
    };

    APIRequest(
      config,
      (res) => {
        if (res?.data) {
          // console.error("all bid queatons", res?.data);
          setQuotations(res?.data);
        }
      },
      (err) => {
        console.error("Error fetching quotations:", err);
      }
    );
  };

  const filteredQuotations = useMemo(() => {
    return quotations.filter((quat) => {
      const statusMatch = quat?.status === selectedQuat;
      const bidMatch = selectedBid?._id
        ? quat?.queryId === selectedBid?._id
        : true;
      const companyMatch = searchQuatQuery.company
        ? quat?.vendorDetails?.companyName
            ?.toLowerCase()
            .includes(searchQuatQuery?.company.toLowerCase())
        : true;
      const phoneNb = searchQuatQuery.responsibleStaffContact
        ? quat?.vendorDetails?.responsibleStaffContact
            ?.toString()
            .includes(searchQuatQuery?.responsibleStaffContact.toString())
        : true;

      return statusMatch && bidMatch && companyMatch && phoneNb;
    });
  }, [quotations, selectedQuat, selectedBid, searchQuatQuery]);

  console.log("Filtered Quotations:", filteredQuotations);

  const handleViewClick = (bid) => {
    setSelectedBid(bid);
    setOpen(true);

    // console.log(bid, "datadata");
    // // console.log(quotations, "datadata");

    // console.log("filteredQuotations", filteredQuotations);

    // const matchedBid = filteredQuotations.filter((match) => match.queryId == bid?._id);

    // console.log("matchedBid", matchedBid);

    // setSelectedQuotation(matchedBid);
  };

  const handleEditAmount = (e, id) => {
    e.stopPropagation();
    setIsLoading(true);

    const config = {
      url: ApiUrl?.updateQuotationsAmount,
      method: "PUT",
      body: {
        quotationId: id,
        amount: amount,
      },
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false);

          // setSelectedQuotation((prevQuotations) => {
          //   console.log("prevQuotations", prevQuotations)

          //   prevQuotations?.map((quotation) =>
          //     quotation._id === id ? { ...quotation, amount: amount } : quotation
          //   )
          // }
          // );
          // setQuotations((prevQuotations) =>
          //   prevQuotations?.map((quotation) =>
          //     quotation?._id === id ? { ...quotation, amount: amount } : quotation
          //   )
          // );

          getAllQuotation();
          toast.success(res?.message);
          handleClose();
          setAmount("");
          setId("");
        }
      },
      (error) => {
        setIsLoading(false);
        console.error(error);
      }
    );
  };

  const handlerUpdateStatus = (e, vendorId, newStatus) => {
    e.stopPropagation();
    setLoading(true);

    const config = {
      url: ApiUrl?.updateQuoteStatus,
      method: "POST",
      body: {
        quotationId: vendorId,
        status: newStatus,
      },
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          toast.success(res?.message);
          setLoading(false);
          getAllQuotation();
          getAllBids();
        }
      },
      (error) => {
        setLoading(false);
        toast.error(error?.message);
      }
    );
  };

  // const handleInvoiceDownload = (id) => {
  //   setLoading(true)
  //   const config = {
  //     url: `${ApiUrl?.getDownloadInvoice}/${id}`,
  //     method: 'post',
  //   };

  //   APIRequest(
  //     config,
  //     (res) => {
  //       if (!res.error) {
  //         setInvoice(res?.data);
  //         toast.success(res?.message);
  //         downloadPDF(Invoice);
  //         setLoading(false)
  //       }
  //     },
  //     (error) => {
  //       setLoading(false)
  //       console.log(error?.message);
  //     }
  //   )
  // }

  // const downloadPDF = async (url) => {
  //   try {

  //     const response = await fetch(url);

  //     if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
  //     const blob = await response.blob();

  //     const blobURL = URL.createObjectURL(blob);

  //     const link = document.createElement("a");
  //     link.href = blobURL;
  //     link.download = "downloaded_receipt.pdf";
  //     document.body.appendChild(link);
  //     link.click();

  //     document.body.removeChild(link);
  //     URL.revokeObjectURL(blobURL);
  //   } catch (error) {
  //     console.error("Error downloading the PDF:", error);
  //   }
  // };

  // const DeleteItem = (_id) => {

  //   setIsLoading(true);
  //   let config = {
  //     url: `${ApiUrl?.deleteRegister}/${_id}`,
  //     method: "delete",
  //   };

  //   APIRequest(
  //     config,
  //     (res) => {
  //       if (!res?.error) {
  //         setIsLoading(false);
  //         toast.success(res?.message);
  //         getAllBids();
  //         handleClose3();
  //       }
  //     },
  //     (err) => {
  //       setIsLoading(false);
  //       if (err?.error) {
  //         toast.error(err?.message);
  //       }
  //     }
  //   );
  // };

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPage) {
      setCurrentPage(newPage);
    }
  };

  const viewData = ["Open", "Closed"];
  const [selectedValue, setSelectedValue] = useState("Open");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return data.filter((bid) => {
      const statusMatch =
        bid.status.toLowerCase() === selectedValue.toLowerCase();
      const company = searchQuery.company
        ? bid?.company?.toLowerCase().includes(searchQuery?.company)
        : true;
      const queryId = searchQuery.queryId
        ? bid?.queryId?.includes(searchQuery?.queryId)
        : true;

      return statusMatch && company && queryId;
    });
  }, [data, selectedValue, searchQuery]);

  // Pagination Calculation (Only Recalculates When Needed)
  const totalPage = useMemo(
    () => Math.ceil(filteredData.length / limit) || 1,
    [filteredData, limit]
  );

  const paginatedData = useMemo(() => {
    return filteredData.slice((currentPage - 1) * limit, currentPage * limit);
  }, [filteredData, currentPage, limit]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedValue, searchQuery]);

  useEffect(() => {
    getAllBids();
    getAllQuotation();
  }, []);

  const handleBudget = (e) => {
    setBudget(e.target.value);
  };

  const onSubmitBudget = (e, vendorId, budget) => {
    e.preventDefault();

    const config = {
      url: ApiUrl?.updateBudget,
      method: "put",
      body: {
        id: vendorId,
        budget: budget,
      },
    };

    setLoadingClient(true);
    APIRequest(
      config,
      (res) => {
        setLoadingClient(false);
        setBudget("");
        if (!res.error) {
          toast.success(res.message);
          // Update local state immediately
          setSelectedBid((prev) => ({
            ...prev,
            budget: budget, // Update the budget in selectedBid
          }));
          getAllBids();
        } else {
          toast.error(res.message);
        }
      },
      (error) => {
        setLoadingClient(false);
        toast.error(error.message);
      }
    );
  };
  return (
    <>
      <TitleChanger title="ALL Query" />
      <BreadCrumb pageTitle="All Query" />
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
        {/* <div style={{ display: "flex", }}> */}
        <div style={{ display: "flex", justifyContent: "end", gap: "10px" }}>
          <div className="UserCreation_search">
            <input
              // style={{ width: "200px" }}
              type="text"
              name="company"
              value={searchQuery?.company}
              onChange={handleSearchChange}
              placeholder="Search company"
            />
          </div>
          <div className="UserCreation_search">
            <input
              type="text"
              name="queryId"
              value={searchQuery?.queryId}
              onChange={handleSearchChange}
              placeholder="Search queryId"
            />
          </div>
        </div>
      </div>
      {/* <div className="Report">
        <hr />
      </div> */}
      <div className="table_info">
        <table>
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Tender ID</th>
              <th>Branch Name</th>
              <th>Employee Contact</th>
              <th>Company Name</th>
              <th>Tender Name</th>
              <th>Tender Category</th>
              {paginatedData[0]?.status === "Open" && <th>Expiry date/time</th>}
              <th>Budget</th>
              <th>Status </th>
              <th>view</th>
              {/* <th>Delete</th> */}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((bid, index) => (
                <tr key={bid._id}>
                  <td>{(currentPage - 1) * limit + index + 1}.</td>
                  <td>{bid?.queryId}</td>
                  <td>{bid?.branchName}</td>
                  <td>{bid?.clientMobile}</td>
                  <td>{bid?.company}</td>
                  <td>{`${bid.pickup?.location} To ${bid?.drop?.location}`}</td>
                  <td>{bid?.materialCategory}</td>

                  {bid?.status === "Open" && (
                    <td> {new Date(bid?.expiryTime).toLocaleString()}</td>
                  )}

                  <td>{bid?.budget}</td>
                  <td>{bid?.status}</td>
                  <td>
                    <div className="Bidsubmission">
                      <button
                        className="Bidsub_view1"
                        onClick={() => handleViewClick(bid)}
                      >
                        <i className="fa-regular fa-eye"></i> View
                        {filteredQuotations.filter(
                          (q) => q?.queryId === bid?._id
                        ).length > 0 && (
                          <span className="notification-badge">
                            {
                              filteredQuotations.filter(
                                (q) => q?.queryId === bid?._id
                              ).length
                            }
                          </span>
                        )}
                      </button>
                    </div>
                  </td>
                  {/* <td>
                    <div className="Bidsubmission">

                      <button className="Bidsub_view2" onClick={() => handleOpen3(bid?._id)}>
                        <i className="fa-solid fa-ban"></i> Close bid
                      </button>
                    </div>
                  </td> */}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="12">No quotations available</td>
              </tr>
            )}
          </tbody>
        </table>
        {totalPage > 0 && (
          <div className="pagination">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPage}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPage}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Modal for Viewing Details */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="Bid_Submission_modal">
            <div className="bid_submodal1">
              <h4>Tender details </h4>
              <span onClick={() => setOpen(false)}>
                <RxCross1 />
              </span>
            </div>

            <div className="bid_submodal2">
              <div className="bid_submodalA">
                <div className="bid_submodala">Tender ID</div>
                <div className="bid_submodalb">{selectedBid?.queryId} </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Tender Name</div>
                <div className="bid_submodalb">
                  {`${selectedBid?.pickup?.location} To ${selectedBid?.drop?.location}`}{" "}
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Company Name</div>
                <div className="bid_submodalb">{selectedBid?.company}</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Tender Category</div>
                <div className="bid_submodalb">
                  {selectedBid?.materialCategory}
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Tender Description</div>
                <div className="bid_submodalb">
                  {selectedBid?.materialDescription}
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Material Weight</div>
                <div className="bid_submodalb">
                  {selectedBid?.materialWeight}
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Vehicle Type</div>
                <div className="bid_submodalb">{selectedBid?.vehicleType}</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Client budget</div>

                <div className="bid_submodalb loading_charges">
                  <div className="bid_submodalb">{selectedBid?.budget}</div>
                  <div>
                    <input
                      type="Number"
                      name="budget"
                      placeholder="Enter budget"
                      value={budget}
                      onChange={handleBudget}
                    />
                  </div>
                  <button
                    onClick={(e) => onSubmitBudget(e, selectedBid?._id, budget)}
                  >
                    {loadingClient ? "Updating..." : "Update budget"}
                  </button>
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Truck length</div>
                <div className="bid_submodalb">{selectedBid?.truckLength}</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Bid start date/time</div>
                <div className="bid_submodalb">
                  {new Date(selectedBid?.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Pickup Location</div>
                <div className="bid_submodalb">
                  {selectedBid?.pickup?.location}
                </div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Drop-off Location</div>
                <div className="bid_submodalb">
                  {selectedBid?.drop?.location}
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "20px",
              }}
            >
              <div className="Usercreation_butt1">
                {viewQuat.map((value) => (
                  <button
                    key={value}
                    className={`report_butt ${
                      value === selectedQuat ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedQuat(value);
                    }}
                  >
                    {value}
                  </button>
                ))}
              </div>
              {/* <div style={{ display: "flex", }}> */}
              <div
                style={{ display: "flex", justifyContent: "end", gap: "10px" }}
              >
                <div className="UserCreation_search">
                  <input
                    // style={{ width: "200px" }}
                    type="text"
                    name="company"
                    value={searchQuatQuery?.company}
                    // onChange={handleSearchChange}
                    onChange={(e) =>
                      setSearchQuatQuery({
                        ...searchQuatQuery,
                        company: e.target.value,
                      })
                    }
                    placeholder="Search company"
                  />
                </div>
                <div className="UserCreation_search">
                  <input
                    type="text"
                    name="responsibleStaffContact"
                    value={searchQuatQuery?.responsibleStaffContact}
                    onChange={(e) =>
                      setSearchQuatQuery({
                        ...searchQuatQuery,
                        responsibleStaffContact: e.target.value,
                      })
                    }
                    placeholder="Search Ph. Number"
                  />
                </div>
              </div>
            </div>

            <div className="bidsubmodal_table">
              <div className="table_info" style={{ marginTop: "0" }}>
                <table>
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>User ID</th>
                      <th>Company Name</th>
                      <th>Company Address</th>
                      <th>Vendor Name</th>
                      <th>Contact Number</th>
                      <th>Email ID</th>
                      <th>Bid Amount </th>
                      <th>Status</th>
                      <th>Edit</th>
                      <th>Actions </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQuotations?.length > 0 ? (
                      filteredQuotations.map((quat, key) => (
                        <tr key={quat?._id}>
                          <td>{key + 1}.</td>
                          <td>{quat?.vendorDetails?.userId}</td>
                          <td>{quat?.vendorDetails?.companyName}</td>
                          <td>{quat?.vendorDetails?.companyAddress}</td>
                          <td>{quat?.vendorDetails?.responsibleStaff}</td>
                          <td>
                            {quat?.vendorDetails?.responsibleStaffContact}
                          </td>
                          <td>{quat?.vendorDetails?.email}</td>
                          <td>{quat?.amount}</td>
                          <td>{quat?.status}</td>
                          <td>
                            {/* <div className="view_mod"> */}
                            <div className="actions">
                              <button
                                className="Approve"
                                onClick={() => {
                                  handleOpen(quat);
                                }}
                              >
                                <FiEdit />
                                Edit
                              </button>
                            </div>
                          </td>
                          <td>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "20px",
                              }}
                            >
                              <div className="actions">
                                <button
                                  className="Approve"
                                  onClick={(e) => {
                                    handlerUpdateStatus(
                                      e,
                                      quat?._id,
                                      "Confirmed"
                                    );
                                  }}
                                >
                                  <MdOutlineDownloadDone />
                                  {loading ? "Approving..." : "Approve"}
                                </button>
                              </div>
                              <div className="actions">
                                <button
                                  className="Deny"
                                  onClick={(e) => {
                                    handlerUpdateStatus(
                                      e,
                                      quat?._id,
                                      "Rejected"
                                    );
                                  }}
                                >
                                  <MdNotInterested />
                                  {loading ? "Rejecting..." : "Reject"}
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6">No quotations available</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Box>
      </Modal>

      <Modal open={openView} onClose={handleClose}>
        <Box sx={style2}>
          <h2>Edit</h2>
          {/* <div style={{ display: "flex", flexDirection: "column", alignItems: "start",  }}> */}
          {/* <div className="report-main"> */}
          <div style={{ marginTop: "20px" }}>
            <label className="textlabel">Bid Amount</label>
            <input
              className="inputQuery"
              type="text"
              name="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter New bid Amount"
            />
          </div>
          <div style={{ marginTop: "20px" }} className="actions">
            <button
              className="Approve"
              onClick={(e) => handleEditAmount(e, id)}
            >
              <MdOutlineDownloadDone />
              {isLoading ? "Updating..." : "Updated"}
            </button>
          </div>
          {/* </div> */}
        </Box>
      </Modal>

      {/* delete confirmation handler */}
      {/* <Modal open={open3} onClose={handleClose3} aria-labelledby="delete-modal-title">
        <Box sx={style3}>
          <Typography id="delete-modal-title" variant="h6" gutterBottom sx={{ textAlign: "center" }}>
            Are you sure?
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
            Do you really want to delete this item? This action cannot be undone.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
            <Button variant="contained" color="error" onClick={() => DeleteItem(deleteID)}>
              Delete
            </Button>
            <Button variant="outlined" onClick={handleClose3}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal> */}
    </>
  );
};

export default BidSubmissions;
