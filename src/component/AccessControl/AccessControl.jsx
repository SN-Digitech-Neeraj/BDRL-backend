import React, { useEffect, useMemo, useState } from 'react'
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import { APIRequest, ApiUrl } from '../../utils/api';
import { toast } from 'react-toastify';
import { Box, Button, Modal, Typography } from '@mui/material';
import { RxCross1 } from 'react-icons/rx';
import { RiTimelineView } from 'react-icons/ri';
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';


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

const style4 = {
    ...style,
    width: "30%",
    height: "30%",
    zIndex: "1100",
    borderRadius: "10px",
    boxShadow: 24,
    p: 4,
};

const limit = 10;

const AccessControl = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [data, setData] = useState([]);
    const [role, setRole] = useState("");
    const [access, setAccess] = useState({
        overView: false,
        reports: false,
        userOverView: false,
        userCreation: false,
        branchCreation: false,
        employeeManagement: false,
        bidSubmission: false,
        paymentHistory: false,
        truckManagement: false,
        master: false,
        createQuery: false,
        bidReview: false,
        LoadReceipt: false,
        ProofOfDelivery: false,
        shipmentTracking: false,
        customerFeedback: false,
        AccessController: false,
    });

    const [open2, setOpen2] = useState(false);
    const handleClose2 = () => setOpen2(false);
    const handleOpen2 = (data) => {
        setSelectedData(data)
        setOpen2(true);
    }
    const [open3, setOpen3] = useState(false);
    const handleClose3 = () => setOpen3(false);
    const handleOpen3 = (data) => {
        setSelectedData(data)
        setOpen3(true);
    }
    const [selectedData, setSelectedData] = useState([]);

    const [deleteID, setDeleteID] = useState("");
    const [open4, setOpen4] = useState(false);
    const handleOpen4 = (id) => {
        setOpen4(true);
        setDeleteID(id);
    };
    const handleClose4 = () => {
        setOpen4(false);
        setDeleteID("");
    }

    const checkboxHandler = (e) => {
        const { name, checked } = e.target;

        setAccess((prev) => ({
            ...prev,
            [name]: checked
        }));
    };

    const updateCheckboxHandler = (e) => {
        const { name, checked } = e.target;

        setSelectedData((prev) => ({
            ...prev,
            [name]: checked
        }));
    };

    const createRoleHandler = (e) => {
        e.preventDefault();
        setIsLoading(true);
        const config = {
            url: ApiUrl?.createRole,
            method: "POST",
            body: {
                ...access,
                roleName: role,
            }
        }

        APIRequest(
            config,
            (res) => {
                setIsLoading(false);
                toast.success(res?.message)
                // console.log("response", res);
                handleClose();
                getAllRoles();
                setAccess({
                    overView: false,
                    reports: false,
                    userOverView: false,
                    userCreation: false,
                    branchCreation: false,
                    employeeManagement: false,
                    bidSubmission: false,
                    paymentHistory: false,
                    truckManagement: false,
                    master: false,
                    createQuery: false,
                    bidReview: false,
                    LoadReceipt: false,
                    ProofOfDelivery: false,
                    shipmentTracking: false,
                    customerFeedback: false,
                    AccessController: false,
                })
                setRole("")
            },
            (error) => {
                setIsLoading(false);
                // console.log(error);
                handleClose();
            }
        )
    }


    const getAllRoles = () => {
        setIsLoading(true);
        const config = {
            url: ApiUrl?.getAllRoles,
            method: "GET",
        }
        APIRequest(
            config,
            (res) => {
                console.log("rlroeoe", res?.data);
                console.log("All role",res);
                const filterData = res?.data?.filter((item) => item.roleName !== "superAdmin");
                // const filterData = res?.data?.filter((item) => item.roleName !== "ONBOARDING EXECUTIVE");
                setData(filterData);
                setIsLoading(false);
            },
            (err) => {
                setIsLoading(false);
                console.log(err);
            },
        )
    }

    const updateHandler = (e) => {
        e.preventDefault();
        setIsLoading(true);

        console.log("updateRoles", selectedData);

        const config = {
            url: ApiUrl?.updateRoles,
            method: "PUT",
            body: {
                ...selectedData,
                id: selectedData?._id
            }
        }

        APIRequest(
            config,
            (res) => {
                setIsLoading(false);
                toast.success(res?.message)
                handleClose3();
                setSelectedData([]);
                getAllRoles();
            },
            (error) => {
                setIsLoading(false);
                // console.log(error);
                handleClose3();
            }
        )
    }

    const DeleteItem = (id) => {
        const config = {
            url: `${ApiUrl?.deleteRoles}${id}`,
            method: "POST",
        }

        APIRequest(
            config,
            (res) => {
                toast.success(res?.message);
                getAllRoles();
                handleClose4();

            },
            (error) => {
                console.log(error);
                handleClose4();
            }
        )
    }


    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const totalPages = Math.ceil(data?.length / limit) || 1;

    const paginatedData = data.slice((currentPage - 1) * limit, currentPage * limit);

    useEffect(() => {
        setCurrentPage(1);
    }, []);
    useEffect(() => {
        getAllRoles();
    }, []);

    return (
        <>
            <TitleChanger title="Access Control" />
            <BreadCrumb pageTitle="Access Control" />
            <div className="">
                <div className="UserCreation_input"
                    onClick={handleOpen}
                >
                    <i class="fa-solid fa-plus"></i>
                    <span>Create New Role</span>
                </div>
            </div>
            <div className="Report">
                <hr />
            </div>
            <div className="table_info">
                <table>
                    <thead>
                        <tr>
                            <th>S No.</th>
                            <th>Role Name</th>
                            <th>roleId</th>
                            <th>View</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            paginatedData.length > 0 ? (
                                paginatedData.map((vendor, index) => (
                                    <tr key={vendor._id}>
                                        <td>{(currentPage - 1) * limit + index + 1}.</td>
                                        <td>{vendor.roleName}</td>
                                        <td>{vendor.roleId}</td>
                                        <td>
                                            <div className="actions">
                                                <div
                                                    className="delete"
                                                    onClick={() => {
                                                        handleOpen2(vendor);

                                                    }}
                                                >
                                                    <RiTimelineView />
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <div
                                                    className="delete"
                                                    onClick={() => handleOpen3(vendor)}
                                                >
                                                    <FaEdit />
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <div
                                                    className="delete"
                                                    onClick={() => handleOpen4(vendor?._id)}
                                                >
                                                    <MdDelete />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5"> <span>No data found</span></td>
                                </tr>
                            )
                        }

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

            {/* vendor register modal */}
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <form
                        onSubmit={createRoleHandler}
                    >
                        <div className="main-client">
                            {/* <div> */}
                            <div className="subclient1">
                                <h2>Create New Role</h2>
                                <strong
                                    onClick={handleClose}
                                >
                                    <RxCross1 />
                                </strong>
                            </div>

                            <div className="subclient2">
                                <div className="subclient21">
                                    <label>Role</label>
                                    <input
                                        type="text"
                                        name="role"
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        placeholder="Enter Role"
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>OverView</label>
                                    <input
                                        type="checkbox"
                                        name="overView"
                                        checked={access?.overView}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>Reports</label>
                                    <input
                                        type="checkbox"
                                        name="reports"
                                        checked={access?.reports}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>userOverView</label>
                                    <input
                                        type="checkbox"
                                        name="userOverView"
                                        checked={access?.userOverView}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>userCreation</label>
                                    <input
                                        type="checkbox"
                                        name="userCreation"
                                        checked={access?.userCreation}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>branchCreation</label>
                                    <input
                                        type="checkbox"
                                        name="branchCreation"
                                        checked={access?.branchCreation}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>employeeManagement</label>
                                    <input
                                        type="checkbox"
                                        name="employeeManagement"
                                        checked={access?.employeeManagement}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>bidSubmission</label>
                                    <input
                                        type="checkbox"
                                        name="bidSubmission"
                                        checked={access?.bidSubmission}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>paymentHistory</label>
                                    <input
                                        type="checkbox"
                                        name="paymentHistory"
                                        checked={access?.paymentHistory}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>truckManagement</label>
                                    <input
                                        type="checkbox"
                                        name="truckManagement"
                                        checked={access?.truckManagement}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>master</label>
                                    <input
                                        type="checkbox"
                                        name="master"
                                        checked={access?.master}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>createQuery</label>
                                    <input
                                        type="checkbox"
                                        name="createQuery"
                                        checked={access?.createQuery}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>BidReview</label>
                                    <input
                                        type="checkbox"
                                        name="bidReview"
                                        checked={access?.bidReview}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>LoadReceipt</label>
                                    <input
                                        type="checkbox"
                                        name="LoadReceipt"
                                        checked={access?.LoadReceipt}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>ProofOfDelivery</label>
                                    <input
                                        type="checkbox"
                                        name="ProofOfDelivery"
                                        checked={access?.ProofOfDelivery}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>shipmentTracking</label>
                                    <input
                                        type="checkbox"
                                        name="shipmentTracking"
                                        checked={access?.shipmentTracking}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>customerFeedback</label>
                                    <input
                                        type="checkbox"
                                        name="customerFeedback"
                                        checked={access?.customerFeedback}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>AccessController</label>
                                    <input
                                        type="checkbox"
                                        name="AccessController"
                                        checked={access?.AccessController}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                            </div>

                            <div className="subclient4">
                                <button
                                    type="submit"
                                >
                                    {isLoading ? "Creating..." : "Create Role"}
                                </button>
                            </div>
                        </div>
                    </form>
                </Box>
            </Modal>

            {/* "View the roles" */}
            <Modal
                open={open2}
                onClose={handleClose2}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <form
                    // onSubmit={createRoleHandler}
                    >
                        <div className="main-client">
                            {/* <div> */}
                            <div className="subclient1">
                                <h3>Role: {selectedData?.roleName}</h3>
                                <strong
                                    onClick={handleClose2}
                                >
                                    <RxCross1 />
                                </strong>
                            </div>

                            <div className="subclient2">
                                <div className="subclient-access">
                                    <label>OverView</label>
                                    <input
                                        type="checkbox"
                                        name="overView"
                                        checked={selectedData?.overView}
                                    // onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>Reports</label>
                                    <input
                                        type="checkbox"
                                        name="reports"
                                        checked={selectedData?.reports}
                                    // onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>userOverView</label>
                                    <input
                                        type="checkbox"
                                        name="userOverView"
                                        checked={selectedData?.userOverView}
                                    // onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>userCreation</label>
                                    <input
                                        type="checkbox"
                                        name="userCreation"
                                        checked={selectedData?.userCreation}
                                    // onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>branchCreation</label>
                                    <input
                                        type="checkbox"
                                        name="branchCreation"
                                        checked={selectedData?.branchCreation}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>employeeManagement</label>
                                    <input
                                        type="checkbox"
                                        name="employeeManagement"
                                        checked={selectedData?.employeeManagement}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>bidSubmission</label>
                                    <input
                                        type="checkbox"
                                        name="bidSubmission"
                                        checked={selectedData?.bidSubmission}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>paymentHistory</label>
                                    <input
                                        type="checkbox"
                                        name="paymentHistory"
                                        checked={selectedData?.paymentHistory}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>truckManagement</label>
                                    <input
                                        type="checkbox"
                                        name="truckManagement"
                                        checked={selectedData?.truckManagement}
                                        onChange={checkboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>master</label>
                                    <input
                                        type="checkbox"
                                        name="master"
                                        checked={selectedData?.master}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>createQuery</label>
                                    <input
                                        type="checkbox"
                                        name="createQuery"
                                        checked={selectedData?.createQuery}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>BidReview</label>
                                    <input
                                        type="checkbox"
                                        name="bidReview"
                                        checked={selectedData?.bidReview}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>LoadReceipt</label>
                                    <input
                                        type="checkbox"
                                        name="LoadReceipt"
                                        checked={selectedData?.LoadReceipt}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>ProofOfDelivery</label>
                                    <input
                                        type="checkbox"
                                        name="ProofOfDelivery"
                                        checked={selectedData?.ProofOfDelivery}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>shipmentTracking</label>
                                    <input
                                        type="checkbox"
                                        name="shipmentTracking"
                                        checked={selectedData?.shipmentTracking}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>customerFeedback</label>
                                    <input
                                        type="checkbox"
                                        name="customerFeedback"
                                        checked={selectedData?.customerFeedback}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>AccessController</label>
                                    <input
                                        type="checkbox"
                                        name="AccessController"
                                        checked={selectedData?.AccessController}
                                    />
                                </div>
                            </div>

                            {/* <div className="subclient4">
                                <button
                                    type="submit"
                                >
                                    {isLoading ? "Creating..." : "Create Role"}
                                </button>
                            </div> */}
                        </div>
                    </form>
                </Box>
            </Modal>

            {/* update modal here  */}
            <Modal
                open={open3}
                onClose={handleClose3}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <form
                        onSubmit={updateHandler}
                    >
                        <div className="main-client">
                            {/* <div> */}
                            <div className="subclient1">
                                <h3>Edit</h3>
                                <strong
                                    onClick={handleClose3}
                                >
                                    <RxCross1 />
                                </strong>
                            </div>
                            <h3>Role : <span>{selectedData?.roleName}</span></h3>
                            <div className="subclient2">
                                <div className="subclient-access">
                                    <label>OverView</label>
                                    <input
                                        type="checkbox"
                                        name="overView"
                                        checked={selectedData?.overView}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>Reports</label>
                                    <input
                                        type="checkbox"
                                        name="reports"
                                        checked={selectedData?.reports}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>userOverView</label>
                                    <input
                                        type="checkbox"
                                        name="userOverView"
                                        checked={selectedData?.userOverView}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>userCreation</label>
                                    <input
                                        type="checkbox"
                                        name="userCreation"
                                        checked={selectedData?.userCreation}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>branchCreation</label>
                                    <input
                                        type="checkbox"
                                        name="branchCreation"
                                        checked={selectedData?.branchCreation}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>employeeManagement</label>
                                    <input
                                        type="checkbox"
                                        name="employeeManagement"
                                        checked={selectedData?.employeeManagement}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>bidSubmission</label>
                                    <input
                                        type="checkbox"
                                        name="bidSubmission"
                                        checked={selectedData?.bidSubmission}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>paymentHistory</label>
                                    <input
                                        type="checkbox"
                                        name="paymentHistory"
                                        checked={selectedData?.paymentHistory}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>truckManagement</label>
                                    <input
                                        type="checkbox"
                                        name="truckManagement"
                                        checked={selectedData?.truckManagement}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>master</label>
                                    <input
                                        type="checkbox"
                                        name="master"
                                        checked={selectedData?.master}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>createQuery</label>
                                    <input
                                        type="checkbox"
                                        name="createQuery"
                                        checked={selectedData?.createQuery}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>BidReview</label>
                                    <input
                                        type="checkbox"
                                        name="bidReview"
                                        checked={selectedData?.bidReview}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>LoadReceipt</label>
                                    <input
                                        type="checkbox"
                                        name="LoadReceipt"
                                        checked={selectedData?.LoadReceipt}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>ProofOfDelivery</label>
                                    <input
                                        type="checkbox"
                                        name="ProofOfDelivery"
                                        checked={selectedData?.ProofOfDelivery}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>shipmentTracking</label>
                                    <input
                                        type="checkbox"
                                        name="shipmentTracking"
                                        checked={selectedData?.shipmentTracking}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>customerFeedback</label>
                                    <input
                                        type="checkbox"
                                        name="customerFeedback"
                                        checked={selectedData?.customerFeedback}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                                <div className="subclient-access">
                                    <label>AccessController</label>
                                    <input
                                        type="checkbox"
                                        name="AccessController"
                                        checked={selectedData?.AccessController}
                                        onChange={updateCheckboxHandler}
                                    />
                                </div>
                            </div>

                            <div className="subclient4">
                                <button
                                    type="submit"
                                >
                                    {isLoading ? "Updating..." : "Update Role"}
                                </button>
                            </div>
                        </div>
                    </form>
                </Box>
            </Modal>

            {/* delete confirmation handler */}
            <Modal open={open4} onClose={handleClose4} aria-labelledby="delete-modal-title">
                <Box sx={style4}>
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
                        <Button variant="outlined" onClick={handleClose4}>
                            Cancel
                        </Button>
                    </Box>
                </Box>
            </Modal>

        </>
    )
}

export default AccessControl
