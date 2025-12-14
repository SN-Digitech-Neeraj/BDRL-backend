import React, { useState, useEffect } from "react";
import { Modal, Box } from "@mui/material";
import { toast } from "react-toastify";
import { MdEdit, MdDelete } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { APIRequest, ApiUrl } from "../../utils/api";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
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
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 360,
  height: 364,
  backgroundColor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};
const style2 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 360,
  height: 200,
  backgroundColor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};

const Branch = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [branchData, setBranchData] = useState({
    branchName: "",
    email: "",
    mobileNo: "",
    address: "",
    city: "",
    zipCode: "",
    state: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [dltId, setDltId] = useState(1);
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [modalOpen, setModalOpen] = useState({
    create: false,
    success: false,
    deleteConfirm: false,
  });

  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);

  const [open1, setOpen1] = useState(false);
  const handleClose1 = () => setOpen1(false);
  const handleOpen1 = () => {
    setOpen1(true);
    handleClose();
  }
  const [open2, setOpen2] = useState(false);
  const handleClose2 = () => setOpen2(false);
  const handleOpen2 = (vendor) => {
    setOpen2(true);
    setSelectedVendor(vendor);
  }
  const [open3, setOpen3] = useState(false);
  const handleClose3 = () => setOpen3(false);
  const handleOpen3 = (vendor) => {
    setOpen3(true);
    setDltId(vendor);
  }



  // const role = sessionStorage.getItem("role");
  const limit = 10;

  const toggleModal = (modalName, open, vendor = null) => {

    setModalOpen((prev) => ({ ...prev, [modalName]: open }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBranchData((prev) => ({ ...prev, [name]: value }));
  };

  const createBranchHandler = () => {
    setIsLoading(true);
    const config = {
      url: ApiUrl?.BranchCreate,
      method: "post",
      body: { ...branchData, role: "admin" },
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
          setBranchData({
            branchName: "",
            email: "",
            mobileNo: "",
            address: "",
            city: "",
            zipCode: "",
            state: "",
          });

          handleOpen1();
          getAllBranchsHandler();

        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    );
  };

  const getAllBranchsHandler = () => {
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.getAllBranch}?${currentPage}&${limit}`,
      method: "GET",
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          setVendors(res?.data || []);
          setTotalPages(Math.ceil((res?.count || 0) / limit));
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error("Error fetching vendor profiles.");
      }
    );
  };

  const updateBranchHandler = () => {
    setIsLoading(true);

    const config = {
      url: ApiUrl?.updateBranch,
      method: "PUT",
      body: {
        "branchId": selectedVendor?._id,
        "branchName": selectedVendor?.branchName,
        "mobileNo": selectedVendor?.mobileNo,
        "address": selectedVendor?.address,
        "city": selectedVendor?.city,
        "zipCode": selectedVendor?.zipCode,
        "email": selectedVendor?.email,
        "state": selectedVendor?.state
      }
    };

    APIRequest(
      config,
      (res) => {
        // console.log("updatedBranchupdatedBranch", res);
        setIsLoading(false);
        if (!res?.error) {

          toggleModal("success", true);
          toast.success(res?.message)
          getAllBranchsHandler();
          handleClose2();
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    )

  }

  const deleteBranch = (_id) => {
    setIsLoading(true);
    const config = {
      url: ApiUrl?.deleteBranch,
      method: "delete",
      body: {
        "id": _id
      }
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
          getAllBranchsHandler();
          handleClose3();
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    );
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!branchData.branchName) {
      toast.error("Branch name is required.");
    } else if (!branchData.email) {
      toast.error("Email field is required.");
    } else if (!branchData.mobileNo || branchData.mobileNo.length !== 10) {
      toast.error("Contact number must be 10 digits.");
    } else {
      createBranchHandler();
    }
  };


  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedVendor((prev) => (
      {
        ...prev,
        [name]: value
      }
    ));
  }

  useEffect(() => {
    getAllBranchsHandler();
  }, [currentPage]);


  return (
    <>
      <TitleChanger title="Branch Management" />
      <BreadCrumb pageTitle="Branch Management" />


      <div>
        <div className="UserCreation_input" onClick={handleOpen}>
          <i class="fa-solid fa-plus"></i>
          <span>Create New Branch</span>
        </div>
        <div className="Report">
          <hr />
        </div>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <form onSubmit={submitHandler}>
              <div className="main-client">
                <div className="subclient1">
                  <h2>Create New Branch</h2>
                  <strong onClick={handleClose}>
                    <RxCross1 />
                  </strong>
                </div>

                <div className="subclient2">
                  <h4>General Details</h4>
                  <div className="subclient21">
                    <label>Branch Name</label>
                    <input
                      type="text"
                      name="branchName"
                      value={branchData?.branchName}
                      onChange={handleInputChange}
                      placeholder="Enter Branch Name"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Email</label>
                    <input
                      type="text"
                      name="email"
                      value={branchData?.email}
                      onChange={handleInputChange}
                      placeholder="Enter Branch Email"
                    />
                  </div>

                  <div className="subclient21">
                    <label>Contact Number</label>
                    <input
                      type="text"
                      name="mobileNo"
                      value={branchData?.mobileNo}
                      onChange={handleInputChange}
                      placeholder="Enter Branch Contact Number"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      value={branchData?.address}
                      onChange={handleInputChange}
                      placeholder="Enter Branch Address"
                    />
                  </div>
                  <div className="subclient21">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={branchData?.city}
                      onChange={handleInputChange}
                      placeholder="Enter Branch City"
                    />
                  </div>
                  <div className="subclient21">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      value={branchData?.state}
                      onChange={handleInputChange}
                      placeholder="Enter Branch State"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Zip Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={branchData?.zipCode}
                      onChange={handleInputChange}
                      placeholder="Enter Branch Zip Code"
                    />
                  </div>
                </div>
                <div className="subclient4">
                  <button type="submit" disabled={isLoading}>
                    {isLoading ? "Creating..." : "Create Branch"}
                  </button>
                </div>
              </div>
            </form>
          </Box>
        </Modal>
        <div className="table_info">
          <table>
            <thead>
              <tr>
                <th>S no.</th>
                <th>Branch Name.</th>
                <th>Contact No.</th>
                <th>Email ID</th>
                <th>City</th>
                <th>State</th>
                <th>Address</th>
                <th>Zip Code</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.length > 0 ? (
                vendors.map((vendor, index) => (
                  <tr key={vendor?.id || index}>
                    <td>{(currentPage - 1) * limit + index + 1}.</td>
                    <td>{vendor?.branchName}</td>
                    <td>{vendor?.mobileNo}</td>
                    <td>{vendor?.email}</td>
                    <td>{vendor?.city}</td>
                    <td>{vendor?.state}</td>
                    <td>{vendor?.address}</td>
                    <td>{vendor?.zipCode}</td>
                    <td>
                      <div className="actions">
                        <div
                          className="delete"
                          onClick={() => handleOpen2(vendor)}
                        >
                          <MdEdit />
                        </div>
                        <div className="actions">
                          <div
                            className="delete"
                            onClick={() => handleOpen3(vendor._id)}
                          >
                            <MdDelete />
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8">No vendor data available</td>
                </tr>
              )}
            </tbody>
            <Modal
              open={open2}
              onClose={handleClose2}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <form onSubmit={(e) => {
                  e.preventDefault(); // Prevents the default form submission
                  updateBranchHandler(); // Calls the update function
                }}>
                  <div className="main-client">
                    <div className="subclient1">
                      <h2>Client Details</h2>
                      <strong onClick={handleClose2}>
                        <RxCross1 />
                      </strong>
                    </div>

                    <div className="subclient2">
                      {selectedVendor && (
                        <>
                          <div className="subclient21">
                            <label>Branch Name</label>
                            <input
                              type="text"
                              name="branchName"
                              value={selectedVendor.branchName || ""}
                              onChange={handleChange}
                              placeholder="Enter Branch name"
                            />
                          </div>
                          <div className="subclient21">
                            <label>Contact Number</label>
                            <input
                              type="text"
                              name="mobileNo"
                              value={selectedVendor.mobileNo || ""}
                              onChange={handleChange}
                              placeholder="Enter Contact Number"
                            />
                          </div>
                          <div className="subclient21">
                            <label>Email</label>
                            <input
                              type="text"
                              name="email"
                              value={selectedVendor.email || ""}
                              onChange={handleChange}
                              placeholder="Enter Email"
                            />
                          </div>
                          <div className="subclient21">
                            <label>Address</label>
                            <input
                              type="text"
                              name="address"
                              value={selectedVendor.address || ""}
                              onChange={handleChange}
                              placeholder="Enter Branch Address"
                            />
                          </div>
                          <div className="subclient21">
                            <label>City</label>
                            <input
                              type="text"
                              name="city"
                              value={selectedVendor.city || ""}
                              onChange={handleChange}
                              placeholder="Enter Branch City"
                            />
                          </div>
                          <div className="subclient21">
                            <label>State</label>
                            <input
                              type="text"
                              name="state"
                              value={selectedVendor.state || ""}
                              onChange={handleChange}
                              placeholder="Enter Branch State"
                            />
                          </div>
                          <div className="subclient21">
                            <label>Zip Code</label>
                            <input
                              type="text"
                              name="zipCode"
                              value={selectedVendor.zipCode || ""}
                              onChange={handleChange}
                              placeholder="Enter Zip Code"
                            />
                          </div>
                          <div className="subclient4" style={{ marginTop: "0px" }}>
                            <button type="submit" style={{ padding: "8px 16px" }}>
                              Save Changes
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </form>
              </Box>
            </Modal>
          </table>

          <div className="pagination">
            <button disabled={currentPage <= 1} onClick={() => handlePageChange(currentPage - 1)}>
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
      </div>

      <Modal
        open={open1}
        onClose={handleClose1}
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
              <p>Branch is Created successfully</p>
            </div>
          </div>
        </Box>
      </Modal>

      <Modal
        open={open3}
        onClose={handleClose3}
      >
        <Box sx={style2}>
          <div className="branch-dlt-mdl">
            <h4>Delete Confirmation</h4>
            <p>Are you sure you want to delete this branch?</p>
            <div className="branch-dlt-mdl-sub">
              <button
                onClick={() => deleteBranch(dltId)}
                disabled={isLoading}
              >
                {isLoading ? "Deleting..." : "Yes, Delete"}
              </button>
              <button onClick={handleClose3}>
                Cancel
              </button>
            </div>
          </div>
        </Box>
      </Modal>

    </>
  );
};

export default Branch;
