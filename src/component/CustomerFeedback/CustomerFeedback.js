import React, { useEffect, useState } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"
import { APIRequest, ApiUrl } from "../../utils/api";

const CustomerFeedback = () => {
  const [clientFeedbackData, setClientFeedbackData] = useState([]);
  const [vendorFeedbackData, setVendorFeedbackData] = useState([]);
  const viewData = ["Client Feedback", "Vendor Feedback"];
  const [selectedValue, setSelectedValue] = useState("Client Feedback");

  // Separate states for pagination
  const [clientCurrentPage, setClientCurrentPage] = useState(1);
  const [clientTotalPages, setClientTotalPages] = useState(1);

  const [vendorCurrentPage, setVendorCurrentPage] = useState(1);
  const [vendorTotalPages, setVendorTotalPages] = useState(1);

  const limit = 6;

  const clientFeedback = () => {
    const config = {
      url: `${ApiUrl?.getAllFeedback}?type=user&page=${clientCurrentPage}&limit=${limit}`,
      method: "get",
    };

    console.log("clientFeedbackConfig", config);
    APIRequest(
      config,
      (res) => {
        if (res?.data) {
          setClientFeedbackData(res.data);

          const totalCount = res?.count;
          setClientTotalPages(Math.ceil(totalCount / limit));
        }
      },
      (err) => {
        console.log("Error fetching feedback", err);
      }
    );
  };

  const vendorFeedback = () => {
    const config = {
      url: `${ApiUrl?.getAllFeedback}?type=vendor&page=${vendorCurrentPage}&limit=${limit}`,
      method: "get",
    };

    console.log("vendorFeedbackConfig", config);
    APIRequest(
      config,
      (res) => {
        if (res?.data) {
          setVendorFeedbackData(res.data);

          const totalCount = res?.count;
          setVendorTotalPages(Math.ceil(totalCount / limit));
        }
      },
      (err) => {
        console.log("Error fetching feedback", err);
      }
    );
  };

  const handlePageChange = (newPage) => {
    if (selectedValue === "Client Feedback") {
      if (newPage > 0 && newPage <= clientTotalPages) {
        setClientCurrentPage(newPage);
      }
    } else {
      if (newPage > 0 && newPage <= vendorTotalPages) {
        setVendorCurrentPage(newPage);
      }
    }
  };

  useEffect(() => {
    if (selectedValue === "Client Feedback") {
      clientFeedback();
    } else {
      vendorFeedback();
    }
  }, [clientCurrentPage, vendorCurrentPage, selectedValue]);

  const feedbackData =
    selectedValue === "Client Feedback"
      ? clientFeedbackData
      : vendorFeedbackData;
  const currentPage =
    selectedValue === "Client Feedback" ? clientCurrentPage : vendorCurrentPage;
  const totalPages =
    selectedValue === "Client Feedback" ? clientTotalPages : vendorTotalPages;

  return (
    <>
      <TitleChanger title="Customer Feedback" />
      <BreadCrumb pageTitle="Customer Feedback" />
      <div className="Customerfeed_Button1">
        {viewData?.map((value) => (
          <button
            className={`report_butt ${value === selectedValue ? "active" : ""}`}
            onClick={() => setSelectedValue(value)}
          >
            {value}
          </button>
        ))}
      </div>

      {selectedValue === "Client Feedback" ? (
        <>
          {/* client feedback start */}
          <div className="Main_feedback">
            {clientFeedbackData.length > 0 ? (
              clientFeedbackData.map((feedback) => (
                <div key={feedback._id} className="Customer_card">
                  <div className="card-content">
                    <div className="img_content">
                      <img
                        src={feedback.userDetails?.image}
                        alt="User Image"
                        className="card-img"
                      />
                      <div className="customer_content">
                        <div className="line">
                          Name:{" "}
                          <span>{`${feedback.userDetails?.firstName} ${feedback.userDetails?.lastName}`}</span>
                        </div>
                        <div className="line">
                          Email: <span>{feedback.userDetails?.email}</span>
                        </div>
                        <div className="line">
                          Contact No.:{" "}
                          <span>{feedback.userDetails?.mobileNo}</span>
                        </div>
                      </div>
                    </div>
                    <h3 className="card-title">{feedback.heading}</h3>
                    <p className="card-description">{feedback.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No feedback available.</p>
            )}
          </div>
          {/* client feedback end */}
        </>
      ) : (
        <>
          {/* vendor feedback start */}
          <div className="Main_feedback">
            {vendorFeedbackData.length > 0 ? (
              vendorFeedbackData.map((feedback) => (
                <div key={feedback._id} className="Customer_card">
                  <div className="card-content">
                    <div className="img_content">
                      <img
                        src={feedback.userDetails?.image}
                        alt="User Image"
                        className="card-img"
                      />
                      <div className="customer_content">
                        <div className="line">
                          Name:{" "}
                          <span>{`${feedback.userDetails?.firstName} ${feedback.userDetails?.lastName}`}</span>
                        </div>
                        <div className="line">
                          Email: <span>{feedback.userDetails?.email}</span>
                        </div>
                        <div className="line">
                          Contact No.:{" "}
                          <span>{feedback.userDetails?.mobileNo}</span>
                        </div>
                      </div>
                    </div>
                    <h3 className="card-title">{feedback.heading}</h3>
                    <p className="card-description">{feedback.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No feedback available.</p>
            )}
          </div>
          {/* vendor feedback end */}
        </>
      )}

      {feedbackData.length >= limit && (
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
      )}
    </>
  );
};

export default CustomerFeedback;
