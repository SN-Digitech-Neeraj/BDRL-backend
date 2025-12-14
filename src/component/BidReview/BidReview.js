import React, { useState } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
import Model from "../Modal/Modal";
import { ApiUrl, APIRequest } from "../../utils/api";
import { toast } from "react-toastify";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  height: "90%",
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

const BidReview = () => {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const [open1, setOpen1] = useState(false);
  const handleOpen1 = () => setOpen1(true);
  const handleClose1 = () => setOpen1(false);

  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);

  const [inputID, setInputID] = useState('');
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  // const handlePageChange = (newPage) => {
  //   if (newPage > 0 && newPage <= totalPages) {
  //     setCurrentPage(newPage);
  //   }
  // };

  const getBidReviewHandler = () => {
    const config = {
      url: ApiUrl?.getBidReviewBYid,
      method: 'post',
      body: {
        queryId: inputID
      }
    };
    console.log('configdetails', config);

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          console.log(res?.data, 'aaaaaaaaaaaasss');
          const totalCount = res?.count || 0;
          setTotalPages(Math.ceil(totalCount / limit));

          setData(res?.data);
        }
      },
      (error) => {
        console.log(error, 'Error fetching review by ID');
      }
    );
  };



  const handleOpen = () => {
    if (inputID.trim() === '') {
      toast.success("Please enter a query ID");
      return;
    }
    setOpen(true);
    getBidReviewHandler();
  };

  // useEffect(() => {
  //   // getBidReviewHandler();
  // }, [inputID]);



  return (
    <>
      <TitleChanger title="Bid Review" />
      <BreadCrumb pageTitle="Bid Review" />
      <div className="main_Bid">
        <div className="Bid_Review">
          <div className="BidReview_input2">
            <h3>User Search by Tender name, instead</h3>
            <div className="input-with-icon">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                name="inputID"
                value={inputID}
                onChange={(e) => setInputID(e.target.value)}
                placeholder="Search by tender Id"
              />
            </div>
          </div>
        </div>
        <div>
          <button onClick={handleOpen}>Search</button>
        </div>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="Bid_Submission_modal">
            <div className="bid_submodal1">
              <h4>Tender details </h4>
              <span onClick={handleClose}>
                <RxCross1 />
              </span>
            </div>
            {
              data.map((query) => (
                <div key={query._id}>
                  <div className="bid_submodal2">
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Query ID</div>
                      <div className="bid_submodalb">{query?.queryId}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Tender Name</div>
                      <div className="bid_submodalb">{`${query?.pickup?.location} To ${query?.drop?.location}`}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Comapany Name</div>
                      <div className="bid_submodalb">{query?.company}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Tender Category</div>
                      <div className="bid_submodalb">{query?.materialCategory}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Tender Description</div>
                      <div className="bid_submodalb">{query?.materialDescription}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Product Type</div>
                      <div className="bid_submodalb">{query?.productType}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Product weight</div>
                      <div className="bid_submodalb">{query?.materialWeight}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Tendor Budget</div>
                      <div className="bid_submodalb">{query?.budget}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Truck Length</div>
                      <div className="bid_submodalb">{query?.truckLength}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Bid start date/time</div>
                      <div className="bid_submodalb">{new Date(query?.createdAt).toDateString()}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Due date/time</div>
                      <div className="bid_submodalb">{new Date(query?.updatedAt).toDateString()}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Pickup Location</div>
                      <div className="bid_submodalb">{query?.pickup?.location}</div>
                    </div>
                    <div className="bid_submodalA">
                      <div className="bid_submodala">Drop-off Location</div>
                      <div className="bid_submodalb">{query?.drop?.location}</div>
                    </div>
                    <div className="modalbuttn_close">
                      {/* <div className="modal_buttn">
                        {" "}
                        <button onClick={handleOpen2}>
                          Download <i class="fa-solid fa-download"></i>
                        </button>{" "}
                      </div> */}
                      <div className="modal_close">
                        <button onClick={handleOpen1}>
                          <i class="fa-solid fa-ban"></i> Close bid
                        </button>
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
                            <th>Comapany Name</th>
                            <th>Comapany Address</th>
                            <th>Full Name</th>
                            <th>Contact No</th>
                            <th>Email ID</th>
                            <th>Bid Amount</th>
                            {/* <th>Actions</th> */}
                          </tr>
                        </thead>
                        <tbody>
                          {query.quotationDetails.length > 0 ?
                            (
                              query?.quotationDetails?.map((quotation, index) => (
                                <tr key={quotation._id}>
                                  <td>{(currentPage - 1) * limit + index + 1}.</td>
                                  <td>{quotation?.vendorDetails?.userId}</td>
                                  <td>{quotation?.vendorDetails?.companyName}</td>
                                  <td>{quotation?.vendorDetails?.companyAddress}</td>
                                  <td>{quotation?.vendorDetails?.responsibleStaff}</td>
                                  <td>{quotation?.vendorDetails?.responsibleStaffContact}</td>
                                  <td>{quotation?.vendorDetails?.email}</td>
                                  <td>{quotation?.amount}</td>
                                </tr>
                              ))) :
                            (<tr>
                              <td colSpan={8}>No Bid available</td>
                            </tr>)
                          }
                        </tbody>
                      </table>
                      {/* <div className="pagination">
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
                      </div> */}
                    </div>
                  </div>
                </div>
              )
              )}

          </div>
        </Box>
      </Modal>
      <Modal open={open1} onClose={handleClose1}>
        <Box sx={style1}>
          <div className="report-main">
            <img
              src="/images/completed.gif"
              height="200px"
              width="214px"
              alt="completed-gif"
            />
            <div className="report_main_sub">
              <p>Bidding has been stopped successfully</p>
              <span style={{ fontSize: "12px", color: "grey" }}>on tues 23 jul 2024 6:46PM Ist</span>
            </div>
          </div>
        </Box>
      </Modal>



      <Model style={style1} open={open2} handleClose={handleClose2} />
    </>
  );
};

export default BidReview;
