import React, { useState } from "react";
import { Modal } from "@mui/material";
import Box from "@mui/material/Box";
import { RxCross1 } from "react-icons/rx";
import Model from "../Modal/Modal";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";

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

const ShippmentTracking = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [open1, setOpen1] = useState(false);
  const handleOpen1 = () => setOpen1(true);
  const handleClose1 = () => setOpen1(false);

  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);

  return (
    <>
      <TitleChanger title="Shipment Tracking " />
      <BreadCrumb pageTitle="Shipment Tracking" />
      <div className="main_Bid">
        <div className="Bid_Review">
          <div className="BidReview_input1">
            <h3>Branch Office</h3>
            <select>
              <option value="">Select Branch Office</option>
              <option value="option1">Delhi </option>
              <option value="option2">UP</option>
              <option value="option3">Kolkata</option>
              <option value="option3">Mumbai</option>
              <option value="option3">Gujarat</option>
              <option value="option3">Bihar</option>
              <option value="option3">Banglore</option>
              <option value="option3">Surat</option>
              <option value="option3">Noida</option>
              <option value="option3">Kerala</option>
              <option value="option3">Chattisgarh</option>
              <option value="option3">Goa</option>
            </select>
          </div>
          <div className="BIDOR" style={{ margin: "10px" }}>
            <span>OR</span>
          </div>
          <div className="BidReview_input2">
            {/* <h3>User Search by Tender name, instead</h3> */}
            <div className="input-with-icon">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search User by Tender name, instead"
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
        // BackdropComponent={CustomBackdrop}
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

            <div className="bid_submodal2">
              <div className="bid_submodalA">
                <div className="bid_submodala">Tender Name</div>
                <div className="bid_submodalb">Logistics_tender</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Tender Category</div>
                <div className="bid_submodalb">Electronic</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Bid start date/time</div>
                <div className="bid_submodalb">Mon 08 jul 11:00AM IST</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Due date/time</div>
                <div className="bid_submodalb">Tue 23 jul 2:00PM IST</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Pickup Location</div>
                <div className="bid_submodalb">Delhi</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Drop-off Location</div>
                <div className="bid_submodalb">Banglore</div>
              </div>
              <div className="bid_submodalA">
                <div className="bid_submodala">Drop-off Date/Time</div>
                <div className="bid_submodalb">Tue 23 jul 2:00PM IST</div>
              </div>
            </div>
            <div className="bidsubmodal_table">
              <div className="table_info" style={{ marginTop: "0" }}>
                <table>
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>EEID</th>
                      <th>Full Name</th>
                      <th>Job Title</th>
                      <th>Department</th>
                      <th>Business Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 10 }, (_, i) => (
                      <tr key={i}>
                        <td>1.</td>
                        <td>E02387</td>
                        <td>Emily Davis</td>
                        <td>Sr. Manager</td>
                        <td>IT</td>
                        <td>Research & Development</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Box>
      </Modal>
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
              <p>Bidding has been stopped successfully</p>
              <span style={{ fontSize: "12px", color: "grey" }}>
                on tues 23 jul 2024 6:46PM Ist
              </span>
            </div>
          </div>
        </Box>
      </Modal>

      <Model style={style1} open={open2} handleClose={handleClose2} />
    </>
  );
};

export default ShippmentTracking;
