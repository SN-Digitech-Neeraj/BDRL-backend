
import React, { useCallback, useEffect, useState} from "react";
import {
  Modal,
  Typography,
  Button,
  TextField, Stack
} from "@mui/material";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
import {
  RiDeleteBack2Fill,
  RiTimelineView,
  RiVerifiedBadgeFill,
} from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { MdOutlineDownloadDone } from "react-icons/md";
import { MdNotInterested } from "react-icons/md";
import { FaDownload } from "react-icons/fa6";
import { toast } from "react-toastify";
import { APIRequestWithFile, APIRequest, ApiUrl } from "../../utils/api";
import axios from "axios";
import * as JSZip from "jszip";
import { saveAs } from "file-saver";
import {
  Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material";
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

const stylet = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
};

const style1 = {
  ...style,
  width: 360,
  height: 364,
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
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
  ...style,
  width: "30%",
  height: "30%",
  zIndex: "1100",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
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

const dateOptions = [
  "Filter",
  "Today",
  "Yesterday",
  "Last 7 Days",
  "Last 15 Days",
  "Custom Range",
];

const VendorCreation = () => {

  const [openFolderModal, setOpenFolderModal] = useState(false);
  const [folderNameInput, setFolderNameInput] = useState("");
  const [pendingDownload, setPendingDownload] = useState(false);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);

  const handleClose = () =>{
    setOpen(false);
    setStep(1);
    setEmail("");
    setOtpSent(false);
    setEnteredOtp("");
  }

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otp, setOtp] = useState("");

  // pamrod handleSendOtp  ##################### OK
  const handleSendOtp = async () => {
    try {

      if (!email){
                toast.error("Email is required.");
                return;
              }
      
              
      const formData = new FormData();
      formData.append('email', email);
      // formData.append('role', "vendor");

      const response = await axios.post(
        'https://api.bhadaapp.com/api/auth/create/vendor',
        formData,
      );
      toast.success(`${response?.data?.message}`);
      setOtpSent(true);
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data?.message || "Something went wrong.");
      } else if (error.request) {
        toast.error("No response received from the server.");
      } else {
        toast.error("Request setup failed.");
      }
    }
  };


  

  // pamrod verifyHandler  ##################### OK
  const verifyHandler = () => {
    // if (!verified.otp) {
    //   console.log('ooiioiii....', verified.otp)
    //   alert("Please enter your OTP.");
    //   return;
    // }

    // if (!/^\d{6}$/.test(verified.otp)) {
    //   alert("OTP must be a 6-digit number.");
    //   return;
    // }
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.verifyVendor}`,
      method: "POST",
      // body: verified,
      body: {
        "email": email,
        "otp": enteredOtp,
        'role': "vendor",
      },
    };
    APIRequest(
      config,
      (res) => {
        toast.success(`${res?.message}`);
        setStep(2)
        //   if (!res?.error) {
        //     setIsLoading(false);
        //     toast?.success(res?.message);
        //     setVerified({
        //       email: "",
        //       otp: "123456",
        //       role: "vendor",
        //     });
        //     handleClose4();
        //     handlerVendorDetails();
        //     handleVerifyOtp()
        //   }
      },
      (error) => {
        setIsLoading(false);
      }
    );
  };
  const resendOtpHandler = () => {
      const config = {
        url: ApiUrl?.vendorResendOtp,
        method: "POST",
        body: {
          "email":email,
          "role": "vendor"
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
    searchEmail: "",
    searchNumber: "",
  });

  const [abortController, setAbortController] = useState(null);
  const [isFiltering, setIsFiltering] = useState(false);
  const [selectedRange, setSelectedRange] = useState("Filter");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [dateRange, setDateRange] = useState({
    today: false,
    yesterday: false,
    last7days: false,
    last15days: false,
  });

  const [imagePrevAdhar, setImagePrevAdhar] = useState(null);
  const [imagePrevPan, setImagePrevPan] = useState(null);
  const [imagePrevRc, setImagePrevRc] = useState(null);
  const [cancelCheckPrev, setCancelCheckPrev] = useState(null);
  const [imagePrevGstn, setImagePrevGstn] = useState(null);
  const [tdDataVendor, setTdDataVendor] = useState([]);
  const [approvedClients, setApprovedClients] = useState([]);
  const [rejectedClients, setRejectedClients] = useState([]);
  
  const [allVendors, setAllVendors] = useState([]);
  const [pendingClients, setPendingClients] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const [status, setStatus] = useState({
    status: "Approved",
  });

  const [open2, setOpen2] = useState(false);
  const handleClose2 = () => setOpen2(false);
  const handleOpen2 = () => {
    setOpen2(true);
    setOpen(false);
    setTimeout(() => {
      handleClose2();
    }, 2000);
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
  };

  const [openView, setIsOpenView] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleOpenView = (e, newData) => {
    e.preventDefault();
    console.log("view vendor:",newData);
    setIsLoading(true);
    if(!newData){
      setIsLoading(false);
      toast.error("Error in data fetch")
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

  // const handleSearchChange = (e) => {
  //   const { name, value } = e.target;
  //   setSearchQuery((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));
  //   setIsFiltering(true);
  //   setCurrentPage(1);
  // };

  const [inputValue, setInputValue] = useState({
    email: "",
    companyName: "",
    companyAddress: "",
    mobileNo: "",
    password: "",
    responsibleStaff: "",
    responsibleStaffContact: "",
    cancelCheckPhoto: null,
    referral: "",
    companyType: "",
    referralCode: "",
    adharaCard: null,
    gstPdf: null,
    panCardPdf: null,
    rcPdf: null,
    bankDetails: {
      bankName: "",
      accountNumber: "",
      IFC: "",
    },
    panCardNumber: "",
    gstNumber: "",
  });

  const handleReset = () => {
    setInputValue({
      companyName: "",
      companyAddress: "",
      responsibleStaff: "",
      email: "",
      mobileNo: "",
      responsibleStaffContact: "",
      password: "",
      companyType: "",
      bankDetails: {
        bankName: "",
        accountNumber: "",
        IFC: "",
      },
      panCardNumber: "",
      gstNumber: "",
      referral: "",
      referralCode: "",
    });
    setImagePrevAdhar(null);
    setImagePrevPan(null);
    setCancelCheckPrev(null);
    setImagePrevRc(null);
    setImagePrevGstn(null);
    setSelectedVendor(null);
    setEnteredOtp("");
    setEmail("");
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

      // Assign the correct preview state based on file type
      if (type === "aadhaar") {
        setInputValue((prev) => ({
          ...prev,
          adharaCard: file,
        }));
        setImagePrevAdhar(fileURL);
      } else if (type === "pan") {
        setInputValue((prev) => ({
          ...prev,
          panCardPdf: file,
        }));
        setImagePrevPan(fileURL);
      } else if (type === "gst") {
        setInputValue((prev) => ({
          ...prev,
          gstPdf: file,
        }));
        setImagePrevGstn(fileURL);
      } else if (type === "rc") {
        setInputValue((prev) => ({
          ...prev,
          rcPdf: file,
        }));
        setImagePrevRc(fileURL);
      } else if (type === "cancelCheck") {
        setInputValue((prev) => ({
          ...prev,
          cancelCheckPhoto: file,
        }));
        setCancelCheckPrev(fileURL);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleNestedInputChange = (e) => {
    const { name, value } = e.target;
    const [parent, child] = name.split(".");

    setInputValue({
      ...inputValue,
      [parent]: {
        ...inputValue[parent],
        [child]: value,
      },
    });
  };

  const handleCustomDateChange = (type, value) => {
    if (type === "from") {
      setFromDate(value);
    } else {
      setToDate(value);
    }

    if (fromDate && toDate && new Date(fromDate) > new Date(toDate)) {
      setError("Start date cannot be later than end date.");
    } else {
      setError("");
    }
  };

  const vendorRegisterHandler = (e) => {
    e.preventDefault();
    
    if (!inputValue.companyName.trim()){
      toast.error("Company Name is required.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.companyAddress.trim()){
      toast.error("Company Address is required.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.responsibleStaff.trim()){
      toast.error("Vendor Name is required.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.mobileNo || inputValue.mobileNo.length !== 10){
      toast.error("Vendor Phone No must be 10 digits.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.responsibleStaffContact || inputValue.responsibleStaffContact.length !== 10){
      toast.error("Responsible Staff No must be atleast 10 digits.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.password || inputValue.password.length < 6){
      toast.error("Password must be at least 6 characters.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.companyType){
      toast.error("Company Type is required.");
      setIsLoading(false);
      return;
    }

    if (!inputValue.bankDetails?.bankName?.trim()){
      toast.error("Bank Name is required.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.bankDetails?.accountNumber?.trim()){
      toast.error("Account Number is required.");
      setIsLoading(false);
      return;
    }
    if (!inputValue.bankDetails?.IFC?.trim()){
      toast.error("IFSC Code is required.");
      setIsLoading(false);
      return;
    }

    if (!inputValue?.panCardNumber?.trim()){
      toast.error("Pancard Number is required.");
      setIsLoading(false);
      return;
    }

    if (!inputValue.gstNumber?.trim()){
      toast.error("GSTIN Number is required.");
      setIsLoading(false);
      return;
    }

    if (!imagePrevGstn){
      toast.error("GST PDF is required.");
      setIsLoading(false);
      return;
    }
    if (!imagePrevAdhar){
      toast.error("Aadhar is required.");
      setIsLoading(false);
      return;
    }
    if (!imagePrevPan){
      toast.error("PAN is required.");
      setIsLoading(false);
      return;
    }
    if (!imagePrevRc){
      toast.error("RC is required.");
      setIsLoading(false);
      return;
    }
    if (!cancelCheckPrev){
      toast.error("Cancel Check photo is required.");
      setIsLoading(false);
      return;
    }

    setShowLoader(true);
    setIsLoading(true);

    const formdata = new FormData();
    formdata.append("role", "vendor");
    formdata.append("email", email);
    formdata.append("companyName", inputValue?.companyName);
    formdata.append("companyAddress", inputValue?.companyAddress);
    formdata.append("mobileNo", inputValue?.mobileNo);
    formdata.append("password", inputValue?.password);
    formdata.append("companytype", inputValue?.companyType);
    formdata.append("responsibleStaff", inputValue?.responsibleStaff);
    formdata.append(
      "responsibleStaffContact",
      inputValue?.responsibleStaffContact
    );
    formdata.append("cancelCheckPhoto", inputValue?.cancelCheckPhoto);
    formdata.append("referral", inputValue?.referral);
    formdata.append("referralCode", inputValue?.referralCode);
    formdata.append("adharaCard", inputValue?.adharaCard);
    formdata.append("gstPdf", inputValue?.gstPdf);
    formdata.append("panCardPdf", inputValue?.panCardPdf);
    formdata.append("rcPdf", inputValue?.rcPdf);
    formdata.append("gstNumber", inputValue?.gstNumber);
    formdata.append("bankDetails.bankName", inputValue?.bankDetails?.bankName);
    formdata.append(
      "bankDetails.accountNumber",
      inputValue.bankDetails?.accountNumber
    );
    formdata.append("bankDetails.IFC", inputValue.bankDetails?.IFC);
    formdata.append("panCardNumber", inputValue?.panCardNumber);

    const config = {
      url: ApiUrl?.vendorRegister,
      method: "post",
      body: formdata,
    };

    APIRequestWithFile(
      config,
      setIsLoading(true),
      (res) => {
        if (!res?.error) {
          setShowLoader(false);
          setIsLoading(false);
          handlerVendorDetails();
          handleReset();
          setOpen(false);
          handleOpen2();
          handleClose(false);
        }
        else {
          setIsLoading(false);
          setShowLoader(false);
                  if (res?.message === "Email already exists!") {
                    
                  setIsLoading(false);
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
                }
      },
      (err) => {
        
        setIsLoading(false);
        setShowLoader(false);
      }
    );
  };

  const handleInputChange = (e, referralType) => {
    const { name, value, checked, contact, resContact} = e.target;

    if (contact === "mobileNo" || resContact==="responsibleStaffContact") {
      if (/^\d{0,10}$/.test(value)) {
        setInputValue({ ...inputValue, [contact]: value, [resContact]:value });
      }
    } else {
      setInputValue({ ...inputValue, [contact]: value, [resContact]:value });
    }

    if (name === "referral") {
      setInputValue((prev) => ({
        ...prev,
        referral: checked ? referralType : "", // Set referral type
        referralCode:
          referralType === "customerReferral"
            ? prev.customerPhoneNumber || ""
            : prev.employeeId || "", // Set referral code based on type
      }));
    } else {
      setInputValue((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const viewData = ["Pending", "Approved", "Rejected"];
  const [selectedValue, setSelectedValue] = useState("Pending");
  
  const handlerVendorDetails = useCallback(() => {
    if (abortController) {
      abortController.abort();
    }

    const newAbortController = new AbortController();
    setAbortController(newAbortController);

    let queryParams = `role=vendor&status=${selectedValue}&page=${currentPage}&limit=${limit}`;
    console.log("queryParams", queryParams);

    if (dateRange?.today) queryParams += `&today=${dateRange?.today}`;
    if (dateRange?.yesterday)
      queryParams += `&yesterday=${dateRange?.yesterday}`;
    if (dateRange?.last7days)
      queryParams += `& last7days=${dateRange?.last7days}`;
    if (dateRange?.last15days)
      queryParams += `& last15days=${dateRange?.last15days}`;
    console.log("queryParams", queryParams);

    if (fromDate) queryParams += `&startDate=${fromDate}`;
    if (toDate) queryParams += `&endDate=${toDate}`;
    if (searchQuery?.searchEmail)
      queryParams += `&email=${searchQuery?.searchEmail}`;
    if (searchQuery?.searchNumber)
      queryParams += `&contact=${searchQuery?.searchNumber}`;


    let config = {
      url: `${ApiUrl?.getUserDetails}?${queryParams}`,
      method: "GET",
      signal: newAbortController.signal,
    };
    setIsLoading(true);
    APIRequest(
      config,
      (res) => {
        if (!res?.error && res?.data?.length > 0) {
          console.log("vendor res:",res.data);
          const total = res?.count;
          console.log("total count vendor res:",total);
          setTotalPages(Math.ceil(total / 10));

          //in case searching fetch all data
          if (isFiltering) {
            setTdDataVendor(res.data);
          } else {

          //selected status comes from backend
            if (selectedValue === "Pending") {
              setTdDataVendor(res.data);
              setPendingClients(res.data);
            } else if (selectedValue === "Approved") {
              setTdDataVendor(res.data);
              setApprovedClients(res.data);
            } else if (selectedValue === "Rejected") {
              setTdDataVendor(res.data);
              setRejectedClients(res.data);
            }
          }  
        } 
        else {
          setTdDataVendor([]);
          setApprovedClients([]);
          setRejectedClients([]);
          setTotalPages(1);
        }
        setIsLoading(false);
        setIsFiltering(false);
      },
      (err) => {
        if (axios.isCancel(error)) {
          console.log("Request canceled:", error.message);
        } else {
          setTdDataVendor([]);
          setApprovedClients([]);
          setRejectedClients([]);
          setIsLoading(false);
          setError(err?.message);
          // toast.error(err?.message)
        }
      }
    );
  }, [currentPage, limit, dateRange, fromDate, toDate, searchQuery, selectedValue, isFiltering]);

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
    setIsFiltering(true);
    setCurrentPage(1);
  };


  useEffect(() => {
    handlerVendorDetails();
  }, [selectedValue, currentPage]);
  
  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // useEffect(() => {
  //   console.log("Vendor tdDataVendor:", tdDataVendor);
  // }, [tdDataVendor,searchQuery]);
  

  const handlerUpdateStatus = (vendorId, newStatus) => {
    console.log("aaaaaaaaaaaaaaaaaaaa", vendorId);
    console.log("bbbbbbbbbbbbbbbbbbbb", newStatus);
    setIsLoading(true);
    const config = {
      url: `${ApiUrl?.updateStatus}`,
      method: "post",
      body: {
        userId: vendorId,
        status: newStatus,
      }
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false);
          toast.success(res?.message);
          setTdDataVendor((prevData) =>
            prevData.map((vendor) =>
              vendor._id === vendorId
                ? { ...vendor, status: newStatus }
                : vendor
            )
          );
          handleCloseView();
          handlerVendorDetails();
        }
      },
      (error) => {
        setIsLoading(false);
        toast.error(error?.message);
      }
    );
  };

  const DeleteItem = (_id) => {
    setIsLoading(true);
    let config = {
      url: `${ApiUrl?.deleteRegister}/${_id}`,
      method: "delete",
    };

    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setIsLoading(false);
          setTdDataVendor((prevData) => {
            const updatedList = prevData.filter((client) => client._id !== _id);
            
            return updatedList;
          });

          toast.success(res?.message);
          handleClose3();
          handlerVendorDetails();
        }
      },
      (err) => {
        setIsLoading(false);
        if (err?.error) {
          toast.error(err?.message);
        }
      }
    );
  };

  
  //download popup with mui library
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
        selectedVendor?.panCardPdf,
        selectedVendor?.gstPdf,
        selectedVendor?.adharaCard,
        selectedVendor?.rcPdf,
        selectedVendor?.bankDetails?.cancelCheckPhoto,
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


  const [showCustomRange, setShowCustomRange] = useState(false);
  const [error, setError] = useState("");

  const [verified, setVerified] = useState({
    email: "",
    otp: "123456",
    role: "vendor",
  });

  const [open4, setOpen4] = useState(false);
  const handleOpen4 = (email) => {
    setOpen4(true);
    setVerified((prev) => ({
      ...prev,
      email: email,
    }));
  };
  const handleClose4 = () => setOpen4(false);

  // const verifyHandler = () => {
  //   // if (!verified.otp) {
  //   //   console.log('ooiioiii....', verified.otp)
  //   //   alert("Please enter your OTP.");
  //   //   return;
  //   // }

  //   // if (!/^\d{6}$/.test(verified.otp)) {
  //   //   alert("OTP must be a 6-digit number.");
  //   //   return;
  //   // }
  //   setIsLoading(true);
  //   const config = {
  //     url: `${ApiUrl?.verifyVendor}`,
  //     method: "POST",
  //     body: verified,
  //   };
  //   APIRequest(
  //     config,
  //     (res) => {
  //       if (!res?.error) {
  //         setIsLoading(false);
  //         toast?.success(res?.message);
  //         setVerified({
  //           email: "",
  //           otp: "123456",
  //           role: "vendor",
  //         });
  //         handleClose4();
  //         handlerVendorDetails();
  //         handleVerifyOtp()
  //       }
  //     },
  //     (error) => {
  //       console.log("error", error);
  //       setIsLoading(false);
  //     }
  //   );
  // };

  useEffect(() => {
    setShowCustomRange(selectedRange === "Custom Range");
    setDateRange({
      today: selectedRange === "Today",
      yesterday: selectedRange === "Yesterday",
      last7days: selectedRange === "Last 7 Days",
      last15days: selectedRange === "Last 15 Days",
    });

    if (selectedRange !== "Custom Range") {
      setFromDate("");
      setToDate("");
    }
  }, [selectedRange]);

  useEffect(() => {
    handlerVendorDetails();
  }, [handlerVendorDetails,selectedValue]);

  useEffect(() => {
  setCurrentPage(1);
}, [selectedValue]);


  const [selectedFiles, setSelectedFiles] = useState({
    gst: null,
    aadhaar: null,
    pan: null,
    rc: null,
    cancelCheck: null,
  });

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

  
  // const handleVerifyOtp = async () => {
  //   if (!email || !email.includes('@')) {
  //     toast.error("Please enter a valid email.");
  //     return;
  //   }
  //   try {
  //     const formData = new FormData();
  //     formData.append('email', email.trim());
  //     formData.append('otp', enteredOtp.trim() || '123456');

  //     const response = await axios.post(
  //       'https://api.bhadaapp.com/api/auth/verified/account',
  //       formData
  //     );

  //     if (response.data.success) {
  //       console.log('5678907689888888888888-----------.', response.data.success)
  //       useEffect(() => {
  //         setStep(2)
  //       }, [])
  //       toast.success('OTP verified successfully!');
  //     } else {
  //       toast.error(response.data.message || 'Invalid OTP');
  //     }
  //   } catch (error) {
  //     console.error('OTP verification failed:', error);
  //     toast.error('Something went wrong');
  //   }
  // };

  // const _parmod = () => {
  //   console.log('pamrododooooooo...............',
  //     inputValue.companyName,
  //     inputValue.companyAddress,
  //     inputValue.responsibleStaff,
  //     inputValue.mobileNo,
  //     inputValue.responsibleStaffContact,
  //     inputValue.password,
  //     inputValue.companyType,
  //     inputValue.bankDetails?.bankName,
  //     inputValue.bankDetails?.accountNumber,
  //     inputValue.bankDetails?.IFC,
  //     inputValue.gstNumber,
  //     imagePrevAdhar,
  //     imagePrevPan,
  //     imagePrevRc,
  //     cancelCheckPrev,
  //     inputValue.referral
  //   )
  // }


  useEffect(() => {
    handlerVendorDetails();
  }, [handlerVendorDetails]);
  
  useEffect(() => {
  }, [tdDataVendor]);

  return (
    <>
      {
        <>
          <div className="Report">
            <div className="Report_main">
              <div className="UserCreation_input"
                onClick={handleOpen}
              >
                <i class="fa-solid fa-plus"></i>
                <span>Create New Vendor</span>
              </div>

              {/* ####################### Parmod  */}
              <div
                style={{ display: "flex", justifyContent: "end", gap: "10px" }}
              >
                <div className="UserCreation_search"  style={{width:"200px"}}>
                  <input
                    type="text"
                    name="searchEmail"
                    value={searchQuery?.searchEmail}
                    onChange={handleSearchChange}
                    placeholder="Search by email"  style={{width:"200px"}}
                  />
                </div>
                <div className="UserCreation_search"  style={{width:"223px"}}>
                  <input
                    type="text"
                    name="searchNumber"
                    value={searchQuery?.searchNumber}
                    onChange={handleSearchChange}
                    placeholder="Search by contact number"  style={{width:"223px"}}
                  />
                </div>
              </div>
            </div>
            <hr />
          </div>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div className="Usercreation_butt1">
                {viewData?.map((value) => (
                  <button
                    className={`report_butt ${value === selectedValue ? "active" : ""
                      }`}
                    onClick={() => setSelectedValue(value)}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <div className="filter-main">
                {showCustomRange && (
                  <div className="custom-range-container">
                    <label htmlFor="startDate">From:</label>
                    <input
                      type="date"
                      id="startDate"
                      value={fromDate}
                      onChange={(e) =>
                        handleCustomDateChange("from", e.target.value)
                      }
                    />
                    <label htmlFor="endDate">To:</label>
                    <input
                      type="date"
                      id="endDate"
                      value={toDate}
                      onChange={(e) =>
                        handleCustomDateChange("to", e.target.value)
                      }
                    />
                  </div>
                )}

                <div className="dropdown-container">
                  <select
                    id="date-range-select"
                    value={selectedRange}
                    onChange={(e) => setSelectedRange(e.target?.value)}
                  >
                    {dateOptions.map((option, i) => (
                      <option key={option} value={i === 0 ? "" : option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            

            {selectedValue === "Pending" ? (
              <>
                <div className="table_info">
                  <table>
                    <thead>
                      <tr>
                        <th>S No.</th>
                        <th>User ID</th>
                        <th>Vendor Name</th>
                        <th>Company Name</th>
                        <th>Contact No.</th>
                        <th>Email ID</th>
                        <th>Status</th>
                        <th>IsVerified</th>
                        <th>View</th>
                        <th>Delete</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingClients.length > 0 ? (
                        pendingClients.map((vendor, index) => (
                          <tr key={vendor?._id}>
                            <td>{(currentPage-1) * limit + index + 1}.</td>
                            <td>{vendor?.userId}</td>
                            <td>{vendor.responsibleStaff}</td>
                            <td>{vendor.companyName}</td>
                            <td>{vendor.responsibleStaffContact}</td>
                            <td>{vendor.email}</td>
                            <td>
                              <div className="actions">
                                <div className="">
                                  {vendor?.status === "Approved"
                                    ? "Approved"
                                    : vendor?.status === "Rejected"
                                      ? "Rejected"
                                      : "Pending"}
                                </div>
                              </div>
                            </td>
                            <td>

                              <div className="actions">
                                <Button
                                  variant="outlined"
                                  onClick={() => handleOpen4(vendor?.email)}
                                >
                                  {vendor?.isVerified ? (
                                    <RiVerifiedBadgeFill />
                                  ) : (
                                    <RiDeleteBack2Fill color="red" />
                                  )}
                                </Button>
                              </div>

                            </td>
                            <td>
                              <div className="actions">
                                <div
                                  className="delete"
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
                          <td colSpan="9">
                            {error ? (
                              <span>{error} </span>
                            ) : (
                              <span>No data found</span>
                            )}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>

                </div>

                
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
              </>
            ) : selectedValue === "Approved" ? (
              <>
                <div className="table_info">
                  <table>
                    <thead>
                      <tr>
                        <th>S No.</th>
                        <th>User ID</th>
                        <th>Vendor Name</th>
                        <th>Company Name</th>
                        <th>Contact No.</th>
                        <th>Email ID</th>
                        <th>Status</th>
                        <th>IsVerified</th>
                        <th>View</th>
                        <th>Delete</th>
                      </tr>
                    </thead>
                    <tbody>
                      {approvedClients.length > 0 ? (
                        approvedClients.map((vendor, index) => (
                          <tr key={vendor._id}>
                            <td>{(currentPage - 1) * limit + index + 1}.</td>
                            <td>{vendor.userId}</td>
                            <td>{vendor.responsibleStaff}</td>
                            <td>{vendor.companyName}</td>
                            <td>{vendor.responsibleStaffContact}</td>
                            <td>{vendor.email}</td>
                            <td>
                              <div className="actions">
                                <div>
                                  {vendor?.status === "Approved"
                                    ? "Approved"
                                    : vendor?.status === "Rejected"
                                      ? "Rejected"
                                      : "Pending"}
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="actions">
                                <Button variant="outlined">
                                  {vendor?.isVerified ? (
                                    <RiVerifiedBadgeFill />
                                  ) : (
                                    <RiDeleteBack2Fill color="red" />
                                  )}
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
                          <td colSpan="9">
                            {error ? (
                              <span>{error} </span>
                            ) : (
                              <span>No data found</span>
                            )}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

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
              </>
            ) : selectedValue === "Rejected" ? (
              <>
                <div className="table_info">
                  <table>
                    <thead>
                      <tr>
                        <th>S No.</th>
                        <th>User ID</th>
                        <th>Vendor Name</th>
                        <th>Company Name</th>
                        <th>Contact No.</th>
                        <th>Email ID</th>
                        <th>Status</th>
                        <th>IsVerified</th>
                        <th>View</th>
                        <th>Delete</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rejectedClients.length > 0 ? (
                        rejectedClients.map((vendor, index) => (
                          <tr key={vendor._id}>
                            <td>{(currentPage - 1) * limit + index + 1}.</td>
                            <td>{vendor.userId}</td>
                            <td>{vendor.responsibleStaff}</td>
                            <td>{vendor.companyName}</td>
                            <td>{vendor.responsibleStaffContact}</td>
                            <td>{vendor.email}</td>
                            <td>
                              <div className="actions">
                                <div>
                                  {vendor?.status === "Approved"
                                    ? "Approved"
                                    : vendor?.status === "Rejected"
                                      ? "Rejected"
                                      : "Pending"}
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="actions">
                                <Button
                                  variant="outlined"
                                  onClick={handleClose3}
                                >
                                  {vendor?.isVerified ? (
                                    <RiVerifiedBadgeFill />
                                  )
                                    :
                                    (
                                      <RiDeleteBack2Fill color="red" />
                                    )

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
                          <td colSpan="9">
                            {error ? (
                              <span>{error} </span>
                            ) : (
                              <span>No data found</span>
                            )}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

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
              </>
            ):null}
          </div>


          

          {/* vendor register modal */}
          <Modal open={open} onClose={handleClose}>

            {showLoader ? (

            <div
                        style={{
                          position: "fixed", 
                          left:"20%",        
                          width: "60%",
                          height: "90%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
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
                      <p style={{ fontWeight: "500",fontSize:"20px" }}>Vendor creation in progress... Please wait</p>
                    </div>
                  </div>
                   ) : (
            <Box sx={stylet}>
              {step == 1 ? (
                <Stack spacing={2}>
                  <Typography variant="h6" gutterBottom>Vendor Registration</Typography>
                  <TextField
                    fullWidth
                    type="email"
                    label="Enter your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  {!otpSent ? (
                    <Button variant="contained" onClick={handleSendOtp}>
                      Send OTP
                    </Button>
                  ) : (
                    <>
                      <TextField
                        fullWidth
                        label="Enter OTP"
                        value={enteredOtp}
                        onChange={(e) => setEnteredOtp(e.target.value)}
                        required
                      />

                      <Button variant="contained" color="success" onClick={verifyHandler}>
                        Verify OTP
                      </Button>
                      <Button variant="contained" color="primary" onClick={resendOtpHandler}>
                        Resend OTP
                      </Button>
                    </>
                  )}
                </Stack>
              ) : (
                <Box sx={style}>
                  <>
                  <form onSubmit={vendorRegisterHandler} className="vendor-form" encType="multipart/form-data" >
                    <div className="main-client">
                      <div className="subclient1">
                        <h2>Vendor Registration</h2>
                        <strong onClick={handleClose}>
                          <RxCross1 />
                        </strong>
                      </div>
                      <div className="subclient2">
                        <div className="subclient21">
                          <label>Company Name</label>

                          {/* ####################  */}
                          <input type="text" name="companyName" value={inputValue.companyName} onChange={handleChange} placeholder="Enter Company Name" />
                        </div>
                        <div className="subclient21">
                          <label>Company Address</label>
                          <input type="text" name="companyAddress" value={inputValue.companyAddress} onChange={handleChange} placeholder="Enter Company Address" />
                        </div>
                        <div className="subclient21">
                          <label>Vendor Name</label>
                          <input type="text" name="responsibleStaff" value={inputValue.responsibleStaff} onChange={handleChange} placeholder="Enter Owner Name" />
                        </div>
                        <div className="subclient21">
                          <label>Vendor Phone No.</label>
                          <input type="text" name="mobileNo" inputMode="numeric" maxLength={10} value={inputValue.mobileNo} onChange={handleChange} placeholder="Enter Contact No" />
                        </div>
                        <div className="subclient21">
                          <label>Responsible Staff Contact No.</label>
                          <input type="text" name="responsibleStaffContact" maxLength={10} inputMode="numeric" value={inputValue.responsibleStaffContact} onChange={handleChange} placeholder="Enter Contact Person No" />
                        </div>
                        <div className="subclient21">
                          <label>Password</label>
                          <input type="text" name="password" value={inputValue.password} onChange={handleChange} placeholder="Enter Password" />
                        </div>
                        <div className="subclient21">
                          <label>Company Type</label>
                          <select name="companyType" value={inputValue.companyType || ""} onChange={handleChange}>
                            <option value="">Select Company</option>
                            <option value="pvt/ltd">Pvt / Ltd</option>
                            <option value="proprietorship">Proprietorship</option>
                            <option value="LLP">LLP</option>
                          </select>
                        </div>
                      </div>

                      {/* Bank Details */}
                      <div className="subclient3">
                        <h4>Bank Details</h4>

                        <div className="subclient21">
                          <label>Bank Name</label>
                          <input type="text" name="bankDetails.bankName" value={inputValue.bankDetails?.bankName} onChange={handleNestedInputChange} placeholder="Enter Bank Name" />
                        </div>

                        <div className="subclient21">
                          <label>Account Number</label>
                          <input type="text" name="bankDetails.accountNumber" value={inputValue.bankDetails?.accountNumber} onChange={handleNestedInputChange} placeholder="Enter Account Number" />
                        </div>

                        <div className="subclient21">
                          <label>Bank IFSC Code</label>
                          <input type="text" name="bankDetails.IFC" value={inputValue.bankDetails?.IFC} onChange={handleNestedInputChange} placeholder="Enter IFSC Code" />
                        </div>
                      </div>

                      {/* Verification Documents */}
                      <div className="subclient3">
                        <h4>Verification Details</h4>
                        <div className="subclient21">
                          <label>GSTIN Number</label>
                          <input type="text" name="gstNumber" value={inputValue.gstNumber} onChange={handleChange} placeholder="Enter GSTIN Number" />
                        </div>

                        <div className="subclient21">
                          <label>Pancard Number</label>
                          <input type="text" name="panCardNumber" value={inputValue?.panCardNumber} onChange={handleChange} placeholder="Enter pancard number" />
                        </div>

                        <input type="file" name="gstPdf" onChange={(e) => handleImageChange(e, "gst")} />
                        {imagePrevGstn && <img src={imagePrevGstn} alt="GST Preview" width="120" height="80" />}

                        <div className="subclient31">
                          <label
                            htmlFor="file-upload1"
                            className="custom-file-upload"
                            style={{ width: "35%", padding: "12px 10px" }}
                          >
                            Upload Aadhar
                          </label>
                          <input
                            id="file-upload1"
                            type="file"
                            name="adharaCardImg"
                            onChange={(e) => handleImageChange(e, "aadhaar")}
                          />

                          {imagePrevAdhar && (
                            <div className="image_preview">
                              <img
                                src={imagePrevAdhar}
                                alt="Selected Preview"
                                style={{
                                  width: "120px",
                                  height: "80px",
                                }}
                              />
                            </div>
                          )}
                        </div>

                        <div className="subclient31">
                          <label
                            htmlFor="file-upload2"
                            className="custom-file-upload"
                            style={{ width: "35%", padding: "12px 10px" }}
                          >
                            Upload Pen
                          </label>
                          <input
                            id="file-upload2"
                            type="file"
                            name="panCardPdfImg"
                            onChange={(e) => handleImageChange(e, "pan")}
                          />

                          {imagePrevPan && (
                            <div className="image_preview">
                              <img
                                src={imagePrevPan}
                                alt="Selected Preview"
                                style={{
                                  width: "120px",
                                  height: "80px",
                                }}
                              />
                            </div>
                          )}
                        </div>

                        <div className="subclient31">
                          <label
                            htmlFor="file-upload3"
                            className="custom-file-upload"
                            style={{ width: "35%", padding: "12px 10px" }}
                          >
                            Upload Vehicle RC
                          </label>
                          <input
                            id="file-upload3"
                            type="file"
                            onChange={(e) => handleImageChange(e, "rc")}
                          />

                          {imagePrevRc && (
                            <div className="image_preview">
                              <img
                                src={imagePrevRc}
                                alt="Selected Preview"
                                style={{
                                  width: "120px",
                                  height: "80px",
                                }}
                              />
                            </div>
                          )}
                        </div>
                        {/* #####################$$$$$$$$$$$$$$$$$$$$$  */}
                        <div className="subclient31">
                          <label
                            htmlFor="file-upload4"
                            className="custom-file-upload"
                            style={{ width: "35%", padding: "12px 10px" }}
                          >
                            Upload Gst Pdf
                          </label>

                          <input
                            id="file-upload4"
                            type="file"
                            name="gstPdf"
                            onChange={(e) => handleImageChange(e, "gst")}
                          />

                          {imagePrevGstn && (
                            <div className="image_preview">
                              <img
                                src={imagePrevGstn}
                                alt="Selected Preview"
                                style={{
                                  width: "120px",
                                  height: "80px",
                                }}
                              />
                            </div>
                          )}
                        </div>

                        {/* ##############################  */}

                        <div className="subclient31">
                          <label
                            htmlFor="file-upload5"
                            className="custom-file-upload"
                            style={{ width: "35%", padding: "12px 10px" }}
                          >
                            Upload CancelCheck
                          </label>
                          <input
                            id="file-upload5"
                            type="file"
                            name="cancelCheckPhoto"
                            onChange={(e) => handleImageChange(e, "cancelCheck")}
                          />

                          {cancelCheckPrev && (
                            <div className="image_preview">
                              <img
                                src={cancelCheckPrev}
                                alt="Selected Preview"
                                style={{
                                  width: "120px",
                                  height: "80px",
                                }}
                              />
                            </div>
                          )}
                        </div>
                        <div className="subclient2">
                          <label>Referral</label>
                          <div className="subclient22">
                            <div>
                              <input
                                type="checkbox"
                                name="referral"
                                value="customerReferral"
                                checked={inputValue.referral === "customerReferral"}
                                onChange={(e) =>
                                  handleInputChange(e, "customerReferral")
                                }
                              />
                              <label> Customer Referral</label>
                            </div>
                            <div>
                              <input
                                type="checkbox"
                                name="referral"
                                value="employeeReferral"
                                checked={inputValue.referral === "employeeReferral"}
                                onChange={(e) =>
                                  handleInputChange(e, "employeeReferral")
                                }
                              />
                              <label> Employee Referral</label>
                            </div>
                          </div>
                        </div>

                        {/* Referral Code Input Field */}
                        {inputValue.referral && (
                          <div className="subclient2">
                            <input
                              type="text"
                              name="referralCode"
                              value={inputValue?.referralCode}
                              onChange={handleInputChange}
                              placeholder="Enter Referral Code"
                            />
                          </div>
                        )}
                      </div>
                      <div className="subclient4">
                        <button type="submit">
                          {showLoader ? "Creating..." : "Create Vendor"}
                        </button>
                      </div>
                    </div>
                  </form>
                 </>      
                </Box>
              )}
            </Box>
                   )}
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
        ) : (
            <Box sx={style2}>
              <div className="Bid_Submission_modal">
                <div className="useroverview_modal">
                  <span onClick={handleCloseView}>
                    <RxCross1 />
                  </span>
                </div>
                <div className="main_userview">
                  <div className="user_overveiwmodal1">
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Vendor ID</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.userId}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Vendor Name</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.responsibleStaff}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Vendor Phone No.</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.mobileNo}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">
                        Responsible Staff Phone No.
                      </div>
                      <div className="bid_submodalb">
                        {selectedVendor?.responsibleStaffContact}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Email</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.email}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Company Name</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.companyName}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Company Type</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.companytype}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Company Address</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.companyAddress}
                      </div>
                    </div>

                    <div className="bid_submodalA">
                      <div className="bid_submodala">Gst Number</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.gstNumber}
                      </div>
                    </div>

                    <div className="bid_submodalA">
                      <div className="bid_submodala">Pancard Number</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.panCardNumber}
                      </div>
                    </div>

                    {/* <h5>Bank Details</h5> */}
                    <div className="bid_submodalA">
                      <div className="bid_submodala">BankName</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.bankDetails?.bankName}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">AccountNumber</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.bankDetails?.accountNumber}
                      </div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">IFC Code</div>
                      <div className="bid_submodalb">
                        {selectedVendor?.bankDetails?.IFC}
                      </div>
                    </div>
                  </div>
                  <div className="useroverview_modalimg">
                    <img src="/images/image6.png" alt="Company Image" />
                  </div>
                </div>

                <div className="view_mod">
                  <div className="actions">
                    <button
                      className="Approve"
                      onClick={() =>
                        handlerUpdateStatus(selectedVendor?._id, "Approved")
                      }
                    >
                      <MdOutlineDownloadDone />
                      Approve
                    </button>
                  </div>
                  <div className="actions">
                    <button
                      className="Deny"
                      onClick={() =>
                        handlerUpdateStatus(selectedVendor?._id, "Rejected")
                      }
                    >
                      <MdNotInterested />
                      Deny
                    </button>
                  </div>
                  <div className="actions">
                    <button className="download" onClick={handleDownload}>
                      <FaDownload />
                          {isLoading ? "Downloading..." : "Download"}
                    </button>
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
                        <span>Vehicle Rc : </span>
                      </div>
                      <div>
                        {" "}
                        <img
                          src={selectedVendor?.rcPdf}
                          alt="rcPdf"
                          height={"120px"}
                          width={"250px"}
                        />
                      </div>
                    </div>

                    <div className="modaling_adhaar">
                      <div className="modal_adhaar">
                        <span>GST : </span>
                        {/* <span>{selectedVendor?.gstNumber}</span> */}
                      </div>
                      <div>
                        {" "}
                        <img
                          src={selectedVendor?.gstPdf}
                          alt="gstPdf"
                          height={"120px"}
                          width={"250px"}
                        />
                      </div>
                    </div>
                  </div>

                  {selectedVendor?.bankDetails?.cancelCheckPhoto !== null ? (
                    <div className="main_adhar_img">
                      <div className="modaling_adhaar">
                        <div className="modal_adhaar">
                          <span>CancelCheck : </span>
                        </div>
                        <div>
                          <img
                            src={selectedVendor?.bankDetails?.cancelCheckPhoto}
                            alt="cancelCheck"
                            height={"120px"}
                            width={"250px"}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <></>
                  )}
                </div>
              </div>
            </Box>
        )}
          </Modal>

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
                  <p>Vendor has been added successfully</p>
                </div>
              </div>
            </Box>
          </Modal>

          {/* delete confirmation handler */}
          <Modal
            open={open3}
            onClose={handleClose3}
            aria-labelledby="delete-modal-title"
          >
            <Box sx={style3}>
              <Typography
                id="delete-modal-title"
                variant="h6"
                gutterBottom
                sx={{ textAlign: "center" }}
              >
                Are you sure?
              </Typography>
              <Typography variant="body1" sx={{ mb: 2, textAlign: "center" }}>
                Do you really want to delete this item? This action cannot be
                undone.
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => DeleteItem(deleteID)}
                >
                  Delete
                </Button>
                <Button variant="outlined" onClick={handleClose3}>
                  Cancel
                </Button>
              </Box>
            </Box>
          </Modal>

          <Modal open={open4} onClose={handleClose4}>
            <Box sx={style4}>
              <h3 style={{ textAlign: "center" }}>Vendor Verification</h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start",
                  gap: "20px",
                  marginTop: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "30px",
                    marginLeft: "6px",
                  }}
                >
                  <label>OTP</label>
                  <div>
                    <input
                      type="text"
                      placeholder="Enter OTP"
                      value={verified?.otp}
                      onChange={(e) =>
                        setVerified((prev) => ({
                          ...prev,
                          otp: e.target.value,
                        }))
                      }
                      style={{
                        padding: "8px",
                        borderRadius: "5px",
                        border: "1px solid gray",
                      }}
                    />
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
                <button
                  onClick={verifyHandler}
                  disabled={isLoading}
                  style={{
                    padding: "10px 15px",
                    backgroundColor: "blue",
                    color: "white",
                    borderRadius: "5px",
                    border: "none",
                  }}
                >
                  {isLoading ? "Verifying..." : "Verify"}
                </button>

                <button
                  onClick={handleClose4}
                  style={{
                    padding: "10px 15px",
                    backgroundColor: "red",
                    color: "white",
                    borderRadius: "5px",
                    border: "none",
                  }}
                >
                  Cancel
                </button>
              </div>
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
      }
    </>
  );
};

export default VendorCreation;
