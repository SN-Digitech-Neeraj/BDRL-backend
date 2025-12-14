import React, { useState } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import { APIRequest, ApiUrl } from "../../utils/api";
import { toast } from "react-toastify";

const PaymentManagement = () => {
  const viewData = ["Client User", "Vendor User"];
  const [setedValue, setSetedValue] = useState("Client User");
  const [inputID, setInputID] = useState(""); // To store Client/Vendor ID
  const [userData, setUserData] = useState(null); // Store fetched user data
  const [paymentDetails, setPaymentDetails] = useState({
    clientTender: "",
    balancePayment: "",
    totalPayment: "",
    paymentMode: "",
    remainingPayment: "",
    advancePayment: "",
    transactionId: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle input changes for the payment form
  const handleInputChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  // Fetch user data based on input ID (Client/Vendor)
  const fetchUserData = () => {
    if (!inputID) {
      setError("Please enter a valid ID");
      return;
    }

    setLoading(true);
    setError(null);

    const role = setedValue === "Client User" ? "Client" : "Vendor"; // Determine role

    const config = {
      url: ApiUrl?.getDetailsById,
      method: "post",
      body: {
        userId: inputID,
        role: role, // Send role as part of the request
      },
    };

    APIRequest(
      config,
      (res) => {
        setLoading(false);
        if (!res.error) {
          setUserData(res?.data); // Store the fetched data
        } else {
          setError("Data not found for the provided ID");
        }
      },
      (error) => {
        setLoading(false);
        setError("Error fetching data");
        console.error("API Error:", error);
      }
    );
  };

  // Handle form submission to create payment
  const handleCreatePayment = () => {
    if (!userData) {
      setError("User data not available. Please fetch data first.");
      return;
    }

    const { userId } = userData;

    const config = {
      url: ApiUrl?.createPayment,
      method: "post",
      body: {
        ...paymentDetails,
        userId,
      },
    };

    console.log('Payment request:', config);

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          console.log("Payment created successfully:", res?.data);
          toast.success("Payment created successfully!");

          // Reset form after successful submission
          setPaymentDetails({
            clientTender: "",
            balancePayment: "",
            totalPayment: "",
            paymentMode: "",
            remainingPayment: "",
            advancePayment: "",
            transactionId: "",
          });
        } else {
          setError("Failed to create payment");
          toast.error(res?.message || "Failed to create payment");
        }
      },
      (err) => {
        console.error("Error in payment creation:", err);
        setError("Error in creating payment");
        toast.error("Error in creating payment.");
      }
    );
  };

  return (
    <>
      <TitleChanger title="Payment Management" />
      <div className="Report_butt2">
        {viewData.map((value) => (
          <button
            key={value}
            className={`report_butt ${value === setedValue ? "active" : ""}`}
            // onClick={() => setsetedValue(value)}
            onClick={() => {
              setSetedValue(value);
              setUserData(null); // Reset data when switching
              setInputID(""); // Clear input field
            }}
          >
            {value}
          </button>
        ))}
      </div>

      {/* Input for Client/Vendor ID */}
      <div className="payment_input">
        <input
          type="text"
          placeholder={setedValue === "Client User" ? "Client ID" : "Vendor ID"}
          name="inputID"
          value={inputID}
          onChange={(e) => setInputID(e.target.value)}
        />
        <i
          className="fa-solid fa-magnifying-glass"
          onClick={fetchUserData}
        ></i>
      </div>

      <hr />

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : userData ? (
        <>
          {/* Display User Data Based on Role */}
          <div className="payment_img">
            <div>
              <img src="/images/image6.png" alt="img" width={"100px"} />
            </div>
            <div className="payment_data">
              {setedValue === "Client User" ? (
                <>
                  {/* Client-specific details */}
                  <div>
                    Company Name: <span className="payfont">{userData?.companyName}</span>
                  </div>
                  <div>
                    Company Status: <span className="payfont1">{userData?.status}</span>
                  </div>
                  <div>Company Address: {userData.companyAddress}</div>
                  <div>Client Name: {userData?.firstName} {userData?.lastName}</div>
                  <div>Client Contact No: {userData?.mobileNo}</div>
                  <div>Email: {userData.email}</div>
                </>
              ) : (
                <>
                  {/* Vendor-specific details */}
                  <div>
                    Company Name: <span className="payfont">{userData?.companyName}</span>
                  </div>
                  <div>
                    Company Status: <span className="payfont1">{userData?.status}</span>
                  </div>
                  <div>Vendor Contact No: {userData?.mobileNo}</div>
                  <div>Vendor Address: {userData?.companyAddress}</div>
                  <div>Responsible Staff Name: {userData?.responsibleStaff}</div>
                  <div>Responsible Staff Contact: {userData?.responsibleStaffContact}</div>
                  <div>Email: {userData.email}</div>
                </>
              )}
            </div>
          </div>

          {/* Payment form */}
          <div className="content_inputA">
            <div className="content_input1">
              Client Tender
              <input
                type="text"
                name="clientTender"
                value={paymentDetails?.clientTender}
                onChange={handleInputChange}
              />
            </div>
            <div className="content_input1">
              Balance Payment
              <input
                type="text"
                name="balancePayment"
                value={paymentDetails?.balancePayment}
                onChange={handleInputChange}
              />
            </div>
            <div className="content_input1">
              Total Payment
              <input
                type="text"
                name="totalPayment"
                value={paymentDetails?.totalPayment}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="content_inputB">
            <div className="content_input2a">
              Payment Mode
              <select
                name="paymentMode"
                value={paymentDetails?.paymentMode}
                onChange={handleInputChange}
              >
                <option value=""></option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Check">Check</option>
              </select>
            </div>
            <div className="content_input2">
              Remaining Payment
              <input
                type="text"
                name="remainingPayment"
                value={paymentDetails?.remainingPayment}
                onChange={handleInputChange}
              />
            </div>
            <div className="content_input2">
              Advance Payment
              <input
                type="text"
                name="advancePayment"
                value={paymentDetails?.advancePayment}
                onChange={handleInputChange}
              />
            </div>
            <div className="content_input2">
              Transaction ID
              <input
                type="text"
                name="transactionId"
                value={paymentDetails?.transactionId}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Save or Cancel Buttons */}
          <div className="payment_button">
            <button className="paybutt1" onClick={handleCreatePayment}>
              Save
            </button>
            <button className="paybutt2">Cancel</button>
          </div>
        </>
      ) : (
        <p>Please enter a valid {setedValue} ID to fetch data.</p>
      )}
    </>
  );
};

export default PaymentManagement;
