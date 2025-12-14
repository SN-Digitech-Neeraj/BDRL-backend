
import React, { useState, useEffect } from "react";
import { Modal, Backdrop } from "@mui/material";
import { styled } from "@mui/system";
import Box from "@mui/material/Box";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";
import { APIRequest, ApiUrl } from "../../utils/api";

const style = {
  position: "absolute",
  top: "25%",
  right: "3%",
  width: "220px",
  height: "200px",
  bgcolor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "5px",
  boxShadow:
    "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
};

const CustomBackdrop = styled(Backdrop)(({ theme }) => ({
  backgroundColor: "hsla(0, 0.00%, 0.00%, 0.00)",
}));

const Home = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [paymentData, setPaymentData] = useState([]);

const fetchAllPayments = () => {
    const config = {
      url: ApiUrl?.getAllPayment,
      method: "GET",
    };

    APIRequest(
      config,
      (res) => {
        if (res?.data) {
          console.log("overview client:",res.data);
          setPaymentData(res.data);
        }
      },
      (err) => console.error("Error fetching payments:", err)
    );
  };

  useEffect(() => {
      fetchAllPayments();
    }, []);


    const [vendorPaymentData, setVendorPaymentData] = useState([]);

    const fetchAllVendorPayments = () => {
        const config = {
          url: ApiUrl?.getVendorPayment,
          method: "GET",
        };
    
        APIRequest(
          config,
          (res) => {
            // console.log(res);
    
            if (res?.data) {
              setVendorPaymentData(res.data);
              console.log("vendor payment data:",res.data);
            }
          },
          (err) => console.error("Error fetching payments:", err)
        );
      };

      useEffect(() => {
          fetchAllVendorPayments();
        }, []);
      
    
  

  return (
    <>
      <TitleChanger title="Overview" />
      <BreadCrumb pageTitle="Overview" />
      <div className="overview-main">
        <div className="filter-icon">
          <img
            onClick={handleOpen}
            src="/images/Filter.png"
            alt="filter-icon"
            style={{ cursor: "pointer" }}
          />
        </div>

        <Modal
          open={open}
          onClose={handleClose}
          BackdropComponent={CustomBackdrop}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <div>
              <ul className="overview-filter">
                <li className="overview-div1">
                  <input
                    type="checkbox"
                    id="today"
                    name="today"
                  // checked={selectedFilters.today}
                  // // onChange={handleCheckboxChange}
                  />
                  <label htmlFor="today">Today's</label>
                </li>
                <li className="overview-div2">
                  <input
                    type="checkbox"
                    id="week"
                    name="week"
                  // checked={selectedFilters.week}
                  // // onChange={handleCheckboxChange}
                  />
                  <label htmlFor="week">This Week</label>
                </li>
                <li className="overview-div1">
                  <input
                    type="checkbox"
                    id="month"
                    name="month"
                  // checked={selectedFilters.month}
                  // onChange={handleCheckboxChange}
                  />
                  <label htmlFor="month">This Month</label>
                </li>
                <li className="overview-div2">
                  <input
                    type="checkbox"
                    id="year"
                    name="year"
                  // checked={selectedFilters.year}
                  // onChange={handleCheckboxChange}
                  />
                  <label htmlFor="year">This Year</label>
                </li>
              </ul>
            </div>
          </Box>
        </Modal>

        <div className="Home_card">
          {/* <div className="filter-icon">
            <img src='/images/Filter.png' alt="filter-icon" />
          </div> */}
          <div className="Home_content">
            <div className="line">Total Revenue</div>
            <div className="line2">
              <i className="fa-solid fa-indian-rupee-sign"></i>12,20,000
            </div>
            <div className="line">By Year 2023-24</div>
          </div>
          <div className="Home_content">
            <div className="line">Total Bids</div>
            <div className="line2 line_2">
              <span> 10,000</span> <h4>Bids</h4>
            </div>
            <div className="line">By Year 2023-24</div>
          </div>
          <div className="Home_content">
            <div className="line">Total Transit orders</div>
            <div className="line2 line_2">
              <span>1000</span>
              <h4>Orders</h4>
            </div>
            <div className="line">By Year 2023-24</div>
          </div>
          <div className="Home_content">
            <div className="line">Total Id Creation</div>
            <div className="line2 line_2">
              <span> 100</span> <h4>Users</h4>
            </div>
            <div className="line">By Year 2023-24</div>
          </div>
        </div>

        <div className="Graph-Loader">
          <div className="graph">
            <img
              src="/images/graphimg.jpg"
              alt="Graph Image"
              width="100%"
              height="100%"
            />
          </div>
          <div className="Loader-Tag">
            <div className="graph1">
              <h3 className="graph1_tag graph1_tag1">Active Shipments</h3>
              <div className="loading-indicator graph1_tag graph11_tag"></div>
              <div className="graph1_tag">
                <div className="graph_tag2">
                  <div className="graph_tag21">
                    <div className="color1"></div>
                    <p>On-Time:40%</p>
                  </div>
                  <div className="graph_tag21">
                    <div className="color2"></div>
                    <p>Running-Late:8%</p>
                  </div>
                </div>
                <div className="graph_tag2">
                  <div className="graph_tag21">
                    <div className="color3"></div>
                    <p>In-Transit:35%</p>
                  </div>
                  <div className="graph_tag21">
                    <div className="color4"></div>
                    <p>Running Ahead:9%</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="home_card2">
              <div className="Home_content2">
                <div className="line">
                  <h4>1,20,000</h4>
                </div>
                <div className="line2">
                  <h4>Pending Payments</h4>
                </div>
                <div className="Home_line3">
                  <div className="line3">In Months</div>
                  <div className="Home_span">
                    Vendor:<span>4</span>
                  </div>
                </div>
              </div>
              <div className="Home_content2">
                <div className="line">
                  <h4>135</h4>
                </div>
                <div className="line2">
                  <h4>New Onboard</h4>
                </div>
                <div className="Home_line3">
                  <div className="line3">In Number</div>
                  <div className="Home_span">
                    Trending:<span>N/A</span>
                  </div>
                </div>
              </div>
              <div className="Home_content2">
                <div className="line">
                  <h4>48</h4>
                </div>
                <div className="line2">
                  <h4>On Time Delivery</h4>
                </div>
                <div className="Home_line3">
                  <div className="line3">
                    OTP/Total:<span>0.00%</span>
                  </div>
                  <div className="Home_span">
                    Trending:<span>N/A</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="Tag-Table">


          <div className="table1">
          <h4>Client Transaction History</h4>
          <div className="table-wrapper">
            <table className="overview_table">
              <thead>
                <tr>
                  <th>S. No.</th>
                  <th>Client Id</th>
                  <th>Client Name</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Received Amount</th>
                  <th>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {paymentData.length > 0 ? (
                  paymentData.map((bid, index) => (
                    <tr key={bid._id}>
                      <td>{index + 1}</td>
                      <td>{bid?.queryDetails?.queryId}</td>
                      <td>{bid?.queryDetails?.clientName}</td>
                      <td>{new Date(bid?.queryDetails?.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}</td>
                      <td>{bid?.totalAmount} Rs.</td>
                      <td>{bid?.totalReceivedAmount} Rs.</td>
                      <td>
                        <span style={{ color: bid?.paymentStatus.includes("fully paid") ? "green" : "red" }}>
                          {bid?.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "left" }}>No payments available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>


        <div className="table1">
          <h4>Vendor Transaction History</h4>
          <div className="table-wrapper">
            <table className="overview_table">
              <thead>
                <tr>
                  <th>S. No.</th>
                  <th>Vendor Id</th>
                  <th>Vendor Name</th>
                  <th>Date</th>
                  <th>Total Amount</th>
                  <th>Paid Amount</th>
                  <th>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {vendorPaymentData.length > 0 ? (
                  vendorPaymentData.map((bid, index) => (
                    <tr key={bid._id}>
                      <td>{index + 1}</td>
                      <td>{bid?.queryDetails?.queryId}</td>
                      <td>{bid?.vendorName}</td>
                      <td>{new Date(bid?.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}</td>
                      <td>{bid?.grandTotal} Rs.</td>
                      <td>{bid?.totalPaidAmount} Rs.</td>
                      <td>
                        <span style={{ color: bid?.paymentStatus === "Payment is pending" ? "red" : "green" }}>
                          {bid?.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "left" }}>No payments available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        

          </div>
        </div>
    </>
  );
};

export default Home;
