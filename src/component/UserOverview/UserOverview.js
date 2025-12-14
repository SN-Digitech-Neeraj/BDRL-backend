
import React, { useEffect, useState } from "react";
import Model from "../Modal/Modal";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
import { ApiUrl, APIRequest } from '../../utils/api';



const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "50%",
  height: "60%",
  backgroundColor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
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
const style3 = {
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
const UserOverview = () => {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [client, setClient] = useState([]);
  const [vendor, setVendor] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const [open, setIsopen] = useState(false);
  const viewData = ["Client User", "Vendor User"];
  const [setedValue, setsetedValue] = useState("Client User");
  const [selectedClient, setselectedClient] = useState("")

  const handleOpen1 = () => setOpen1(true);
  const handleClose1 = () => setOpen1(false);

  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);

  const handleOpen = (clientItem) => {
    setIsopen(true);
    setselectedClient(clientItem);
  };
  const handleClose = () => setIsopen(false);


  const getClientDetails = (role) => {
    setIsLoading(true);
    let config = {
      url: `${ApiUrl?.getUserDetails}?role=user&${limit}&page=${currentPage}`,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          console.log("Full Client Response:", res);

          console.log("Client profile response:", res?.data);

          setClient(res?.data);

          const totalCount = res?.count;
          setTotalPages(Math.ceil(totalCount / limit));
          setIsLoading(false);
        }
      },
      (err) => {
        setIsLoading(false);
      }
    );

  };


  const getVendorDetails = (role) => {
    setIsLoading(true);
    let config = {
      url: `${ApiUrl?.getUserDetails}?role=vendor&${limit}&page=${currentPage}`,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setVendor(res?.data);

          const totalCount = res?.count;
          setTotalPages(Math.ceil(totalCount / limit));
          setIsLoading(false);
        }
      },
      (err) => {
        setIsLoading(false);
      }
    );
  };


  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  useEffect(() => {
    if (setedValue === "Client User") {
      getClientDetails();
    } else {
      getVendorDetails();
    }
  }, [currentPage, setedValue]);

  return (
    <>
      <TitleChanger title="User Overview" />
      <BreadCrumb pageTitle="User Overview" />
      <div className="Report">

        <Model style={style} open={open} handleClose={handleClose} />
        <div className="Report_butt1">
          {viewData?.map((value) => (
            <button
              className={`report_butt ${value === setedValue ? "active" : ""}`}
              onClick={() => setsetedValue(value)}
            >
              {value}
            </button>
          ))}
        </div>
        {setedValue === "Client User" ? (
          <>
            <div className="table_info">
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>User ID</th>
                    <th>Client Name</th>
                    <th>Company Name </th>
                    <th>Client Address</th>
                    <th>Contact No.</th>
                    <th>Email Id</th>
                    <th>Aadhaar Photo</th>
                    <th>PAN Photo</th>
                    <th>GSTIN Photo</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {

                    client?.map((clientItem, index) => (
                      <tr key={index}>
                        <td>{(currentPage - 1) * limit + index + 1}.</td>
                        <td>{clientItem.userId}.</td>
                        <td>{`${clientItem?.firstName} ${clientItem?.lastName}`}</td>
                        <td>{clientItem?.companyName}</td>
                        <td>{clientItem?.companyAddress}</td>
                        <td>{clientItem?.mobileNo}</td>
                        <td>{clientItem?.email}</td>
                        <td>
                          <img
                            src={clientItem?.adharaCard}
                            alt="Aadhar"
                            width={"100px"}
                          />
                        </td>
                        <td>
                          <img
                            src={clientItem?.panCardPdf}
                            alt="PAN"
                            width={"100px"}
                          />
                        </td>
                        {/* <td>{clientItem?.pan || "8V76BBTBRV6"}</td> */}
                        <td>
                          <img
                            src={clientItem?.gstPdf}
                            alt="GSTIN"
                            width={"100px"}
                            height={"50px"}
                          />
                        </td>
                        <td>
                          <div className="table2_fullbtn">
                            <button className="table2_Button" onClick={() => handleOpen(clientItem)}>
                              View<i className="fa-regular fa-eye"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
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
            {/* client user table end */}
          </>
        ) : (
          <>
            {/* vendor user table start */}
            <div className="table_info">
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>User ID</th>
                    <th>Vendor Name</th>
                    <th>Company Name </th>
                    <th>Vendor Address</th>
                    {/* <th>Contact No.</th> */}
                    <th>Email Id</th>
                    <th>Staff Contact No.</th>
                    {/* <th>Aadhaar No.</th> */}
                    <th>Aadhaar Photo</th>
                    {/* <th>PAN no.</th> */}
                    <th>PAN Photo</th>
                    {/* <th>GSTIN No.</th> */}
                    <th>GSTIN Photo</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendor.map((venderItem, index) => (
                    <tr key={venderItem?.id}>
                      <td>{(currentPage - 1) * limit + index + 1}.</td>
                      <td>{venderItem?.userId}</td>
                      <td>{venderItem?.responsibleStaff} </td>
                      <td>{venderItem?.companyName}</td>
                      <td>{venderItem?.companyAddress}</td>
                      {/* <td>{venderItem?.mobileNo}</td> */}
                      <td>{venderItem?.email}</td>
                      <td>{venderItem.responsibleStaffContact}</td>
                      {/* <td>{}</td> */}
                      <td>
                        {" "}
                        <img
                          src={venderItem?.adharaCard}
                          alt="img"
                          width={"100px"}
                        ></img>{" "}
                      </td>
                      {/* <td>4C765EVR7BT8T</td> */}
                      <td>
                        {" "}
                        <img
                          src={venderItem?.panCardPdf}
                          alt="img"
                          width={"100px"}
                        ></img>{" "}
                      </td>
                      {/* <td>8V76BBTBRV6</td> */}
                      <td>
                        {" "}
                        <img
                          src={venderItem?.gstPdf}
                          alt="img"
                          width={"100px"}
                          height={"50px"}
                        ></img>{" "}
                      </td>
                      <td>
                        <div className="table2_fullbtn">
                          <button className="table2_Button" onClick={() => handleOpen(venderItem)}>
                            View<i className="fa-regular fa-eye"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                  }
                </tbody >
              </table >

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
            </div >
            {/* vender user table end */}
          </>
        )}
      </div >
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>

          <div className="Bid_Submission_modal">
            <div className="useroverview_modal">
              <span onClick={handleClose}>
                <RxCross1 />
              </span>
            </div>
            <div className="main_userview">
              <div className="user_overveiwmodal1">
                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Name</div>
                  <div className="bid_submodalb">{selectedClient?.companyName}</div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Client Name</div>
                  <div className="bid_submodalb">{`${selectedClient.firstName} ${selectedClient?.lastName}`}</div>
                </div>

                <div className="bid_submodalA">
                  <div className="bid_submodala">Company Address</div>
                  <div className="bid_submodalb">
                    {selectedClient?.companyAddress}
                  </div>
                </div>
                <div className="bid_submodalA">
                  <div className="bid_submodala">Contact no.</div>
                  <div className="bid_submodalb">{selectedClient.mobileNo}</div>
                </div>

                <div className="bid_submodalA">
                  <div className="bid_submodala">Email</div>
                  <div className="bid_submodalb">{selectedClient.email}</div>
                </div>
              </div>
              <div className="useroverview_modalimg">
                <img src="/images/image6.png" alt="Company Image" />
              </div>
            </div>

            <div className="mainmodal_adhar">
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>Pancard No.</span> FHG4566UY7R
                </div>
                <div>
                  {" "}
                  <img
                    src={selectedClient?.panCardPdf}
                    alt="img"
                    height={"80px"}
                    width={"150px"}
                  />
                </div>
              </div>
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>Adhaar No.</span> FHG4566UY7R
                </div>
                <div>
                  {" "}
                  <img
                    src={selectedClient?.adharaCard}
                    alt="img"
                    height={"80px"}
                    width={"150px"}
                  ></img>{" "}
                </div>
              </div>
              <div className="modaling_adhaar">
                <div className="modal_adhaar">
                  <span>GST No.</span> FHG4566UY7R
                </div>
                <div>
                  {" "}
                  <img
                    src={selectedClient.gstPdf}
                    alt="img"
                    height={"80px"}
                    width={"150px"}
                  ></img>{" "}
                </div>
              </div>
            </div>
          </div>
        </Box>
      </Modal>

      <Model style={style3} open={open2} handleClose={handleClose2} />
    </>
  );
};

export default UserOverview;
