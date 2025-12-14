
import React, { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
import { RiDeleteBack2Fill, RiVerifiedBadgeFill, RiTimelineView } from "react-icons/ri";
import { MdEdit, MdDelete } from "react-icons/md";
import { APIRequest, APIRequestWithFile, ApiUrl } from "../../utils/api";
import { toast } from "react-toastify";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import { Button, Typography } from "@mui/material";
import { MdOutlineDownloadDone } from "react-icons/md";
import { MdNotInterested } from "react-icons/md";
import { FaDownload } from "react-icons/fa6";
import * as JSZip from "jszip";
import { saveAs } from "file-saver";
import axios from "axios";

import {
  Dialog, DialogTitle, DialogContent, DialogActions,TextField
} from "@mui/material";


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

const styles = {
  large: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "462px",
    height: "90%",
    backgroundColor: "background.paper",
    borderRadius: "10px",
    boxShadow: 20,
    p: 4,
    border: "none !important",
    outline: "none",
    overflow: "auto",
    scrollbarWidth: "none",
    zIndex: "1100",
  },
  small: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 360,
    height: 380,
    backgroundColor: "background.paper",
    border: "none",
    outline: "none",
    borderRadius: "10px",
    boxShadow: 24,
    p: 4,
  },
};

const style2 = {
  ...style,
  width: "60%",
  height: "90%",
  border: "none !important",
  overflow: "auto",
  scrollbarWidth: "none",
  zIndex: "1100",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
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
  width: "30%",
  height: "30%",
  borderRadius: "10px",
  boxShadow: 24,
  zIndex: "1100",
  p: 4,
};

const EmployeeManagement = () => {

  const [openFolderModal, setOpenFolderModal] = useState(false);
  const [folderNameInput, setFolderNameInput] = useState("");
  const [pendingDownload, setPendingDownload] = useState(false);


  const [isLoading, setIsLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [data, setData] = useState([]);
  const [role, setRole] = useState("");
  const [branchName, setBranchName] = useState("");
  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [salary, setSalary] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [panImage, setPanImage] = useState(null);
  const [aadhaarImage, setAadhaarImage] = useState(null);
  const [mobileNo, setMobileNo] = useState("");
  const [address, setAddress] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // const [totalPages, setTotalPages] = useState(1);
  const [employee, setEmployee] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [selectedEmpVerify, setSelectedEmpVerify] = useState(null);
  const [otp, setOtp] = useState("");

  const [branchData, setBranchData] = useState([]);

  const limit = 10;

  const [profilePreview, setProfilePreview] = useState("");
  const [panPreview, setPanPreview] = useState("");
  const [aadhaarPreview, setAadhaarPreview] = useState("");

  const [modalType, setModalType] = useState(null);

  // Determine which style to use based on modalType
  const modalStyle = ["details", "create"].includes(modalType)
    ? styles.large
    : styles.small;

  const handleOpenModal = (type, employeeData = null) => {
    setModalType(type);
    if (type === "details") {
      setSelectedEmployee({
        ...employeeData,
        // employeeId: employeeData?.employeeId ?? "",
        email: employeeData?.email ?? "",
        contact: employeeData?.contact ?? "",
        address: employeeData?.address ?? "",
        destination: employeeData?.destination ?? "",
        branchName: employeeData?.branchName ?? "",
        role: employeeData?.role ?? "",
      });
    } else {
      setSelectedEmployee(null);
    }
  };
  const handleCheckModel = (type, employeeData = null) => {
    setModalType(type);
    if (type === "verify") {
      setSelectedEmpVerify(employeeData);
    } else {
      setSelectedEmpVerify(null);
    }
  };

  const handleCloseModal = () => {
    setTimeout(() => {
      setModalType(null);
    }, 1500);
  };


  const [selectedVendor, setSelectedVendor] = useState(null);
  const [openView, setIsOpenView] = useState(false);

  const handleOpenView = (e, newData) => {
    setIsLoading(true);
    e.preventDefault();
    if(!newData){
      setIsLoading(false);
      toast.error("Something went wrong");
    }
    else{
      setIsLoading(false);
      setIsOpenView(true);
      setSelectedVendor(newData);
    }
  };

  const handleCloseView = () => {
    setIsOpenView(false);
  };

  

  const [showLoader, setShowLoader] = useState(false);
    useEffect(() => {
      if (openView) {
        setShowLoader(true); 
        const timer = setTimeout(() => {
          setShowLoader(false); 
        }, 2000);
  
        return () => clearTimeout(timer); 
      }
}, [openView]);

//   const handleDownload = async () => {
//     setShowLoader(true);
//     setIsLoading(true);

//   const fileUrls = [
//     selectedVendor?.uploadImg,
//     selectedVendor?.panCardPdf,
//     selectedVendor?.adharaCard
//   ].filter(Boolean);

//   if (fileUrls.length === 0) {
//     toast.error("No files to download.");
//     setIsLoading(false);
//     return;
//   }

//   const folderName = prompt("Enter a name for the folder", "vendor-files");

//   if (!folderName) {
//     toast.error("No folder name provided.");
//     setIsLoading(false);
//     return;
//   }

//   const zip = new JSZip();
//   const fileNamesSet = new Set();

//   try {
//     const filePromises = fileUrls.map(async (fileUrl, index) => {
//       try {
//         const response = await fetch(fileUrl, { mode: "cors" });

//         if (!response.ok) {
//           throw new Error(`Failed to fetch: ${fileUrl}`);
//         }

//         const blob = await response.blob();

//         if (!blob || blob.size === 0) {
//           return;
//         }

//         let decodedUrl = decodeURIComponent(fileUrl);
//         let fileName = decodedUrl.split("/").pop() || `file_${index}`;

//         while (fileNamesSet.has(fileName)) {
//           const ext = fileName.split(".").pop();
//           const baseName = fileName.replace(`.${ext}`, "");
//           fileName = `${baseName}_${index}.${ext}`;
//         }

//         fileNamesSet.add(fileName);
//         // console.log("Added to zip:", fileName);
//         zip.file(fileName, blob);

//         await new Promise((res) => setTimeout(res, 200));

//       } catch (error) {
//         // console.error(`Failed to download file: ${fileUrl}`, error);
//         // toast.error(`Failed to download: ${fileUrl}`);
//       }
//     });

//     await Promise.all(filePromises); 

//     await new Promise((res) => setTimeout(res, 2000)); // 2 seconds

//     const zipBlob = await zip.generateAsync({ type: "blob" });
//     saveAs(zipBlob, `${folderName}.zip`);
//     toast.success("Files have been downloaded as a ZIP file!");
//   } catch (error) {
//     // console.error("ZIP generation failed:", error);
//     toast.error("Failed to generate ZIP file.");
//   } finally {
//     setShowLoader(false);
//     setIsLoading(false);
//   }
// };

  const handleDownload = () => {
  if (
    !selectedVendor?.uploadImg &&
    !selectedVendor?.panCardPdf &&
    !selectedVendor?.adharaCard
  ) {
    toast.error("No files to download.");
    return;
  }

  setOpenFolderModal(true);
  setPendingDownload(true);
};


  const handleFolderSubmit = async () => {
  setOpenFolderModal(false);
  setShowLoader(true);
  setIsLoading(true);

  const folderName = folderNameInput.trim();
  if (!folderName) {
    toast.error("No folder name provided.");
    setIsLoading(false);
    return;
  }

  const fileUrls = [
    selectedVendor?.uploadImg,
    selectedVendor?.panCardPdf,
    selectedVendor?.adharaCard,
  ].filter(Boolean);

  const zip = new JSZip();
  const fileNamesSet = new Set();

  try {
    const filePromises = fileUrls.map(async (fileUrl, index) => {
      try {
        const response = await fetch(fileUrl, { mode: "cors" });

        if (!response.ok) throw new Error(`Failed to fetch: ${fileUrl}`);

        const blob = await response.blob();
        if (!blob || blob.size === 0) return;

        let decodedUrl = decodeURIComponent(fileUrl);
        let fileName = decodedUrl.split("/").pop() || `file_${index}`;

        while (fileNamesSet.has(fileName)) {
          const ext = fileName.split(".").pop();
          const baseName = fileName.replace(`.${ext}`, "");
          fileName = `${baseName}_${index}.${ext}`;
        }

        fileNamesSet.add(fileName);
        zip.file(fileName, blob);

        await new Promise((res) => setTimeout(res, 200));
      } catch (err) {
      }
    });

    await Promise.all(filePromises);
    await new Promise((res) => setTimeout(res, 2000));

    const zipBlob = await zip.generateAsync({ type: "blob" });
    saveAs(zipBlob, `${folderName}.zip`);
    toast.success("Files have been downloaded as a ZIP file!");
  } catch (error) {
    toast.error("Failed to generate ZIP file.");
  } finally {
    setShowLoader(false);
    setIsLoading(false);
    setFolderNameInput("");
    setPendingDownload(false);
  }
};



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

  const employeeRegisterHandler = (e) => {
    e.preventDefault();

    if (!profilePreview){
      toast.error("Profile Image is required.");
      return;
    }

    if (!role.trim()){
          toast.error("Employee role is required.");
          return;
        }
        if (!branchName.trim()){
          toast.error("BranchName is required.");
          return;
        }
        if (!name.trim()){
          toast.error("Employee Name is required.");
          return;
        }
        if (!mobileNo || mobileNo.length !== 10){
          toast.error("Employee Phone No must be 10 digits.");
          return;
        }
        if (!destination.trim()){
          toast.error("Designation is required.");
          return;
        }
        if (!password || password.length < 6){
          toast.error("Password must be at least 6 characters.");
          return;
        }

        if (!email.trim()){
          toast.error("Email is required.");
          return;
        }
    
        if (!salary.trim()){
          toast.error("Salary is required.");
          return;
        }
        if (!panPreview){
          toast.error("PAN is required.");
          return;
        }
        if (!aadhaarPreview){
          toast.error("Aadhar is required.");
          return;
        }


    const formdata = new FormData();
    formdata.append("email", email);
    formdata.append("contact", mobileNo);
    formdata.append("destination", destination);
    formdata.append("address", address);
    formdata.append("adharaCard", aadhaarImage);
    formdata.append("panCardPdf", panImage);
    formdata.append("uploadImg", profileImage);
    formdata.append("name", name);
    formdata.append("salary", salary);
    formdata.append("password", password);
    formdata.append("roleId", role);
    formdata.append("branchName", branchName);

    setIsLoading(true);
    let config = {
      url: ApiUrl?.employeeRegister,
      method: "post",
      body: formdata,
    };
    console.log("successsuccess", config);
    APIRequestWithFile(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
          getAdminsDetails();
          setProfileImage(null);
          setPanImage(null);
          setAadhaarImage(null);
          setBranchName("");
          setEmail("");
          setName("");
          setDestination("");
          setMobileNo("");
          setAddress("");
          setProfilePreview(null);
          setPanPreview(null);
          setAadhaarPreview(null);
          handleCloseModal();
          handleOpenModal("success");
          getAdminsDetails();
          setRole('');
          setPassword('')
        }
        else {
          setIsLoading(false);
          // console.log("error occur at employee register",res);
                  if (res?.message === "Employee with this email already exists!") {
                    toast.error(
                      "This email is already registered. Please use a different email."
                    );
                  } else {
                    setIsLoading(false);
                    toast.error(
                      res?.message || "Something went wrong12. Please try again."
                    );
                    toast.error(res?.message);
                  }
                  setIsLoading(false);
                }
      },
      (err) => {
        // console.log("errerrerr", err);
        setIsLoading(false);
      
        const errorMessage = err?.data?.message || err?.message || "Something went wrong.";
        
        if (errorMessage === "Employee with this email already exists!") {
          toast.error("This email is already registered. Please use a different email.");
        } else {
          toast.error(errorMessage);
        }
      }
    );

  };

  const getAllRoles = () => {
    setIsLoading(true);
    const config = {
      url: ApiUrl?.getAllRoles,
      method: "GET",
    }
    APIRequest(
      config,
      (res) => {
        const filterData = res?.data
          ?.filter((item) => item.roleName !== "superAdmin") // Remove superAdmin
          ?.map(({ roleName, roleId }) => ({ roleName, roleId })); // Keep only roleName & roleId

        setData(filterData);
        setIsLoading(false);
      },
      (err) => {
        setIsLoading(false);
        console.log(err);
      },
    )
  }

  const getAdminsDetails = () => {
    setIsLoading(true);
    let config = {
      url: `${ApiUrl?.getEmployee}`,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {

          const filterData = res?.data?.filter((item) => item.role !== "superAdmin");
          setEmployee(filterData || []);

          // const totalCount = res?.count;
          // setTotalPages(Math.ceil(totalCount / limit));
          setIsLoading(false);
        }
      },
      (err) => {
        setIsLoading(false);
      }
    );
  };

  const updateEmployeeHandler = (updatedEmployeeData) => {
    setIsLoading(true);

    let formdata = new FormData();
    formdata.append("role", updatedEmployeeData?.role);
    formdata.append("destination", updatedEmployeeData?.destination);
    formdata.append("contact", updatedEmployeeData?.contact);
    formdata.append("address", updatedEmployeeData?.address);
    formdata.append("salary", updatedEmployeeData?.salary);
    formdata.append("branchName", updatedEmployeeData?.branchName);


    let config = {
      url: `${ApiUrl?.editEmployee}/${updatedEmployeeData?._id}`,
      method: "put",
      body: formdata,
    };
    APIRequestWithFile(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
          getAdminsDetails();
          handleCloseModal();
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    );
  };

  const DeleteItem = (e, _id) => {
    e.preventDefault();
    setIsLoading(true);

    let config = {
      url: `${ApiUrl?.deleteEmployee}/${_id}`,
      method: "DELETE",
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
          getAdminsDetails();
          handleClose3();
          handleCloseModal();
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error("Error deleting employee: " + err?.message);
      }
    );
  };

  const handleImageChange = (e, type) => {
    const file = e.target.files[0];

    if (file) {
      const fileType = file.type;
      const allowedTypes = ["image/jpeg", "image/png"];

      // Validate file type
      if (!allowedTypes.includes(fileType)) {
        alert("Only JPG and PNG images are allowed!");
        return;
      }

      const fileURL = URL.createObjectURL(file);
      if (type === "profile") {
        setProfileImage(file);
        setProfilePreview(fileURL);
      } else if (type === "pan") {
        setPanImage(file);
        setPanPreview(fileURL);
      } else if (type === "aadhaar") {
        setAadhaarImage(file);
        setAadhaarPreview(fileURL);
      }
    }
  };


  

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const getAllBranchHandler = () => {
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.getAllBranch}`,
      method: "GET",
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          setBranchData(res?.data || []);
          // setTotalPages(Math.ceil((res?.count || 0) / limit));
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error("Error fetching vendor profiles.");
      }
    );
  };

  const VerifyEmpHandler = () => {
    setVerifyLoading(true)
    const config = {
      url: ApiUrl?.verifyAccount,
      method: "POST",
      body: {
        "email": selectedEmpVerify.email,
        "otp": otp,
      }
    }

    APIRequest(config,
      (res) => {
        setVerifyLoading(false)
        handleCloseModal();
        getAdminsDetails();
        toast.success(res?.message)
        setOtp("");
        setSelectedEmpVerify();
      },
      (err) => {
        setVerifyLoading(false)
        toast.error(err?.message);
      }
    )
  }

  const resendOtpHandler = () => {

    const config = {
      url: ApiUrl?.resendOtp,
      method: "POST",
      body: {
        "email": selectedEmpVerify.email,
        "role": selectedEmpVerify.role
      }
    }

    APIRequest(config,
      (res) => {
        toast.success(res?.message);
      },
      (err) => {
        toast.error(err?.message);

      }
    )
  }

  const [searchQuery, setSearchQuery] = useState({
    email: "",
    contact: "",
    name: "",
  });

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchQuery((prev) => ({
      ...prev,
      [name]: value
    }));
    setCurrentPage(1);
  };

  const filteredData = Array.isArray(employee) ? employee.filter(emp => {
    const name = searchQuery.name
      ? emp?.name?.toLowerCase().includes(searchQuery.name.toLowerCase())
      : true;
    const email = searchQuery.email
      ? emp?.email?.toLowerCase().includes(searchQuery.email.toLowerCase())
      : true;
    const contact = searchQuery.contact
      ? emp?.contact?.toLowerCase().includes(searchQuery.contact.toLowerCase())
      : true;

    return name && email && contact;
  }) : [];


  // Correct totalPages calculation
  const totalPages = Math.ceil(filteredData.length / limit) || 1;

  // Correctly slice the paginated data
  const paginatedData = filteredData.slice((currentPage - 1) * limit, currentPage * limit);


  // Ensure we reset to page 1 if filtering changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);


  useEffect(() => {
    getAllBranchHandler();
    getAdminsDetails();
    getAllRoles();
  }, []);


  return (
    <>
      <TitleChanger title="Employee Management" />
      <BreadCrumb pageTitle="Employee Management" />

      <div style={{ display: "flex", textAlign: "center", justifyContent: "space-between", }}>
        {/* <div className="Usercreation_butt1"> */}
        <div
          className="Employemanage_input"
          onClick={() => handleOpenModal("create")}
        >
          <i class="fa-sol_id fa-plus"></i>
          <span>Add New Employee</span>
        </div>

        {/* </div> */}
        {/* <div style={{ display: "flex", }}> */}
        <div style={{ display: "flex", justifyContent: "end", gap: "10px", marginTop: "15px", }}>
          <div className="UserCreation_search" >
            <input
              style={{ width: "200px" }}
              type="text"
              name="name"
              value={searchQuery?.name}
              onChange={handleSearchChange}
              placeholder="Search name"
            />
          </div>
          <div className="UserCreation_search">
            <input
              type="text"
              name="email"
              value={searchQuery?.email}
              onChange={handleSearchChange}
              placeholder="Search email"
            />
          </div>
          <div className="UserCreation_search">
            <input
              type="text"
              name="contact"
              value={searchQuery?.contact}
              onChange={handleSearchChange}
              placeholder="Search contact"
            />
          </div>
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
              <th>Employee ID</th>
              <th>Role</th>
              <th>Name</th>
              <th>Email Id</th>
              <th>Designation</th>
              <th>Contact No.</th>
              <th>Address</th>
              <th>Branch Name</th>
              <th>Salary</th>
              <th>AdharaCard </th>
              <th>PanCard </th>
              <th>User </th>
              <th>IsVerified </th>
              <th>View </th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((vendor, index) => (
                <tr key={vendor?.id || index}>
                  <td>{(currentPage - 1) * limit + index + 1}.</td>
                  <td>{vendor?.userId}</td>
                  <td>{vendor?.role}</td>
                  <td>{vendor?.name}</td>
                  <td>{vendor?.email}</td>
                  <td>{vendor?.destination}</td>
                  <td>{vendor?.contact}</td>
                  <td>{vendor?.address}</td>
                  <td>{vendor?.branchName}</td>
                  <td>{vendor?.salary}</td>
                  <td>
                    {" "}
                    <img
                      src={vendor?.adharaCard}
                      alt="img"
                      width={"100px"}
                    ></img>{" "}
                  </td>
                  <td>
                    {" "}
                    <img
                      src={vendor?.panCardPdf}
                      alt="img"
                      width={"100px"}
                    ></img>{" "}
                  </td>
                  <td>
                    {" "}
                    <img
                      src={vendor?.uploadImg}
                      alt="img"
                      width={"100px"}
                      height={"50px"}
                    ></img>{" "}
                  </td>
                  <td>
                    <div className="actions">
                      <Button variant="outlined" onClick={() => handleCheckModel("verify", vendor)}>
                        {vendor?.isVerified ? <RiVerifiedBadgeFill /> : <RiDeleteBack2Fill color="red" />
                        }
                      </Button>
                    </div>
                  </td>

                  <td>
                                                <div className="actions">
                                                  <div
                                                    className="view"
                                                    onClick={(e) => handleOpenView(e, vendor)}
                                                  >
                                                    <RiTimelineView />
                                                  </div>
                                                </div>
                                              </td>

                  <td>
                    <div className="actions">
                      <div
                        className="delete"
                        onClick={() => handleOpenModal("details", vendor)}
                      >
                        <MdEdit />
                      </div>

                    </div>
                  </td>

                  <td>
                    <div className="actions">
                      <div
                        className="delete"
                        onClick={() => handleOpen3(vendor?._id)}
                      >
                        <MdDelete />
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No vendor data available</td>
              </tr>
            )}{" "}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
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


      {/* employee register model */}
      <Modal
        open={modalType !== null}
        onClose={handleCloseModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          {modalType === "create" && (
            <div className="main-client">
              <form onSubmit={employeeRegisterHandler}>
                <div className="subclient1">
                  <h3>Create New Employee</h3>
                  <strong onClick={handleCloseModal}>
                    <RxCross1 />
                  </strong>
                </div>
                <div className="upload_file" style={{ marginBottom: "10px" }}>
                  <label
                    htmlFor="profile-upload"
                    className="custom-file-upload"
                  >
                    Upload Profile Image
                  </label>
                  <input
                    id="profile-upload"
                    type="file"
                    onChange={(e) => handleImageChange(e, "profile")}
                  />
                  {profilePreview && (
                    <div className="image_preview">
                      <img src={profilePreview} alt="Profile Preview" />
                    </div>
                  )}
                </div>
                <div className="subclient2">
                  <div className="subclient21">
                    <label>Employee Role</label>
                    <select
                      style={{ border: "2px solid black", borderRadius: "6px", padding: "14px", }}
                      name="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    >
                      <option value="">Select Your role</option>
                      {
                        data?.map((item) => (
                          <option key={item?.roleId} value={item?.roleId}>{item?.roleName}</option>
                        ))
                      }


                    </select>
                  </div>
                  <div className="subclient21">
                    <label>Branch Name</label>
                    <select
                      style={{ border: "2px solid black", borderRadius: "6px", padding: "14px", }}
                      name="branchName"
                      value={branchName}
                      onChange={(e) => setBranchName(e.target.value)}
                    >
                      <option value="">Select Your Branch</option>
                      {
                        branchData?.map((item) => (
                          <option key={item?._id} value={item?.branchName}>{item?.branchName}</option>
                        ))
                      }

                    </select>
                  </div>
                  <div className="subclient21">
                    <label>Enter name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter Employee Name"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Designation</label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Enter Designation Name"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Contact No</label>
                    <input
                      type="text"
                      value={mobileNo}
                      inputMode="numeric" maxLength={10}
                      onChange={(e) => setMobileNo(e.target.value)}
                      placeholder="Enter Contact No"
                    />
                  </div>

                  <div className="subclient21">
                    <label>Email </label>
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter Email "
                    />
                  </div>
                  <div className="subclient21">
                    <label>Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter Employee Password"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Employee Address</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter Employee Address"
                    />
                  </div>
                  <div className="subclient21">
                    <label>Salary</label>
                    <input
                      type="number"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      placeholder="Enter Salary"
                    />
                  </div>
                  <div className="upload_file" style={{ marginBottom: "10px" }}>
                    <label htmlFor="pan-upload" className="custom-file-upload">
                      Upload PAN Image
                    </label>
                    <input
                      id="pan-upload"
                      type="file"
                      onChange={(e) => handleImageChange(e, "pan")}
                    />
                    {panPreview && (
                      <div className="image_preview">
                        <img src={panPreview} alt="PAN Preview" />
                      </div>
                    )}
                  </div>
                  <div className="upload_file" style={{ marginBottom: "10px" }}>
                    <label
                      htmlFor="aadhaar-upload"
                      className="custom-file-upload"
                    >
                      Upload Aadhaar Image
                    </label>
                    <input
                      id="aadhaar-upload"
                      type="file"
                      onChange={(e) => handleImageChange(e, "aadhaar")}
                    />
                    {aadhaarPreview && (
                      <div className="image_preview">
                        <img src={aadhaarPreview} alt="Aadhaar Preview" />
                      </div>
                    )}
                  </div>


                  <div
                    style={{
                      display: "flex",
                      justifyContent: "end",
                      gap: "25px",
                    }}
                  >
                    <div className="subclient4">
                      <button type="submit" disabled={isLoading}>
                        {isLoading ? "Creating..." : "Create Employee"}
                      </button>
                    </div>
                    <div onClick={handleCloseModal} className="subclient4">
                      <button>Cancel</button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          )}

          {modalType === "success" && (
            <div className="report-main">
              <img
                src="/images/completed.gif"
                height="200px"
                width="214px"
                alt="completed-gif"
              />
              <div className="report_main_sub">
                <p>Employee has been added successfully</p>
              </div>
            </div>
          )}

          {modalType === "details" && (
            <div className="main-client">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateEmployeeHandler(selectedEmployee);
                }}
              >
                <div className="subclient1">
                  <h3>Edit Employee Details</h3>
                  <strong onClick={handleCloseModal}>
                    <RxCross1 />
                  </strong>
                </div>
                <div className="subclient2">
                  <div className="subclient21">
                    <label>Role</label>
                    <input
                      type="text"
                      placeholder="Enter Role Name"
                      value={selectedEmployee?.role || ""}
                      onChange={(e) =>
                        setSelectedEmployee({
                          ...selectedEmployee,
                          role: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="subclient21">
                    <label>Designation</label>
                    <input
                      type="text"
                      placeholder="Enter Designation Name"
                      value={selectedEmployee?.destination || ""}
                      onChange={(e) =>
                        setSelectedEmployee({
                          ...selectedEmployee,
                          destination: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="subclient21">
                    <label>Contact No.</label>
                    <input
                      type="text"
                      placeholder="Enter Contact No."
                      value={selectedEmployee?.contact || ""}
                      onChange={(e) =>
                        setSelectedEmployee({
                          ...selectedEmployee,
                          contact: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="subclient21">
                    <label>Address</label>
                    <input
                      type="text"
                      placeholder="Enter Address "
                      value={selectedEmployee?.address || ""}
                      onChange={(e) =>
                        setSelectedEmployee({
                          ...selectedEmployee,
                          address: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="subclient21">
                    <label>Branch</label>
                    <input
                      type="text"
                      placeholder="Enter Branch Name"
                      value={selectedEmployee?.branchName || ""}
                      onChange={(e) =>
                        setSelectedEmployee({
                          ...selectedEmployee,
                          branchName: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="subclient21">
                    <label>Employee Salary</label>
                    <input
                      type="text"
                      placeholder="Enter Salary"
                      value={selectedEmployee?.salary || ""}
                      onChange={(e) =>
                        setSelectedEmployee({
                          ...selectedEmployee,
                          salary: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="subclient4" style={{ marginTop: "0px" }}>
                    <button type="submit" style={{ padding: "8px 16px" }}>
                      Save Changes
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}
          {modalType === "verify" && (
            <div className="main-client">
              <div className="subclient1">
                <h3>Verify Employee Details</h3>
                <strong onClick={handleCloseModal}>
                  <RxCross1 />
                </strong>
              </div>
              <div className="subclient2">
                <div className="subclient21">
                  <label>Role</label>
                  <input
                    type="text"
                    name="role"
                    value={selectedEmpVerify?.role || ""}
                  />
                </div>
                <div className="subclient21">
                  <label>Email</label>
                  <input
                    type="text"
                    name="email"
                    value={selectedEmpVerify?.email || ""}
                  />
                </div>
                <div className="subclient21">
                  <label>OTP</label>
                  <input
                    type="text"
                    placeholder="Enter OTP No."
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value)
                    }
                  />
                </div>
                <div className="subclient4" style={{ marginTop: "0px" }}>
                  <button
                    type="submit"
                    style={{ padding: "8px 16px" }}
                    onClick={VerifyEmpHandler}
                  >
                    {verifyLoading ? "verifying..." : " Verify Employee"}
                  </button>
                  <button
                    type="submit"
                    onClick={resendOtpHandler}
                    style={{ padding: "8px 16px", marginLeft: "20px" }}>
                    Resend OTP
                  </button>
                </div>
              </div>
              {/* </form> */}
            </div>
          )}

          {modalType === "remove" && (
            <div className="report-main">
              <img
                src="/images/thinking.gif"
                height="200px"
                width="130px"
                alt="thinking-gif"
              />
              <div className="report_main_sub">
                <p>Are you sure you want to cancel the file preparation?</p>
              </div>
              <div className="report_cancel">
                <button className="report_cancel1" onClick={handleCloseModal}>
                  Do not Remove
                </button>
              </div>
            </div>
          )}

          {modalType === "remove-success" && (
            <div className="report-main">
              <img
                src="/images/completed.gif"
                height="200px"
                width="214px"
                alt="completed-gif"
              />
              <div className="report_main_sub">
                <p>Employee has been removed successfully.</p>
              </div>
            </div>
          )}
        </Box>
      </Modal>




      {/* view model */}
                <Modal
                  open={openView}
                  onClose={handleCloseView}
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

                    // <div style={{backgroundColor:"red",height:"200px",width:"400px"}}>
                    //   <img src="/images/loader.gif" alt="Loading..." />
                    //   <p>Download in progress... Please wait</p>
                    // </div>
                  ) : (
                  <Box sx={style2}>
                    <>
                    <div className="Bid_Submission_modal">
                      <div className="useroverview_modal">
                        <span onClick={handleCloseView}>
                          <RxCross1 />
                        </span>
                      </div>
                      <div className="main_userview">
                        <div className="user_overveiwmodal1">
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Employee ID</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.userId}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Role</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.role}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Name</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.name}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">
                              Email
                            </div>
                            <div className="bid_submodalb">
                              {selectedVendor?.email}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Designation</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.destination}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Contact</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.contact}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Address</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.address}
                            </div>
                          </div>
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Branch Name</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.branchName}
                            </div>
                          </div>
                          {/* <h5>Bank Details</h5> */}
                          <div className="bid_submodalA">
                            <div className="bid_submodala">Salary</div>
                            <div className="bid_submodalb">
                              {selectedVendor?.salary}
                            </div>
                          </div>
                        <div className="useroverview_modalimg">
                          <img src="/images/image6.png" alt="Company Image" />
                        </div>
                      </div>
                      
                      </div>
      
                      <div className="view_mod">
                        <div className="actions">
                          <button className="download" onClick={handleDownload}>
                            <FaDownload />
                            {isLoading ? "Downloading..." : "Download"}
                          </button>
                        </div>
                      </div>
                        </div>
      
                      <div className="main_adhar">
                        <div className="main_adhar_img">
                          <div className="modaling_adhaar">
                            <div className="modal_adhaar">
                              <span>PanCard : </span>
                            </div>
                            <div>
                              <img
                                src={selectedVendor?.panCardPdf}
                                alt="img"
                                height={"120px"}
                                width={"250px"}
                              />
                            </div>
                          </div>
                          <div className="modaling_adhaar">
                            <div className="modal_adhaar">
                              <span>Aadhaar : </span>
                            </div>
                            <div>
                              <img
                                src={selectedVendor?.adharaCard}
                                alt="adharaCard"
                                height={"120px"}
                                width={"250px"}
                              />
                            </div>
                          </div>
                        </div>
      
                        <div className="main_adhar_img">
                          <div className="modaling_adhaar">
                            <div className="modal_adhaar">
                              <span>Profile Image : </span>
                            </div>

                            <div>
                              {" "}
                              <img
                                src={selectedVendor?.uploadImg}
                                alt="rcPdf"
                                height={"120px"}
                                width={"250px"}
                              />
                            </div>

                          </div>
                        </div>
                      </div>
                      </>
                  </Box>
                  )}
                </Modal>


      {/* delete confirmation handler */}
      <Modal open={open3} onClose={handleClose3} aria-labelledby="delete-modal-title">
        <Box sx={style3}>
          <Typography id="delete-modal-title" variant="h6" gutterBottom sx={{ textAlign: "center" }}>
            Are you sure?
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
            Do you really want to delete this item? This action cannot be undone.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
            <Button variant="contained" color="error" onClick={(e) => DeleteItem(e, deleteID)}>
              Delete
            </Button>
            <Button variant="outlined" onClick={handleClose3}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* download window using mui                 */}
      <Dialog open={openFolderModal} onClose={() => setOpenFolderModal(false)} fullWidth maxWidth="sm">
        <DialogTitle>Enter Folder Name</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Folder Name"
            type="text"
            fullWidth
            variant="outlined"
            value={folderNameInput}
            onChange={(e) => setFolderNameInput(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenFolderModal(false)}>Cancel</Button>
          <Button onClick={handleFolderSubmit} disabled={!folderNameInput.trim()}>
            Download ZIP
          </Button>
        </DialogActions>
      </Dialog>                

    </>
  );
};

export default EmployeeManagement;
