import React, { useEffect, useState } from "react";
import { APIRequest, ApiUrl } from "../../utils/api";
import { toast } from "react-toastify";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index";

const vehicleBodyTypes = [
  { value: "Open", label: "Open" },
  { value: "Closed", label: "Close" },
];

const expiryTime = [
  { value: 15, label: "15 Hours" },
  { value: 16, label: "16 Hours" },
  { value: 18, label: "18 Hours" },
];

const CreateQuery = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [clientData, setClientData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filteredBranchData, setFilteredBranchData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQueryBranch, setSearchQueryBranch] = useState("");
  const [branchData, setBranchData] = useState("");

  const [material, setMaterial] = useState([]);
  const [weight, setWeight] = useState([]);
  const [truckLength, setTruckLength] = useState([]);

  const [formData, setFormData] = useState({
    clientId: "",
    adminId: "",
    clientName: "",
    branchName: "",
    pickupCity: "",
    dropCity: "",
    materialCategory: "",
    materialDescription: "",
    vehicleType: "",
    materialWeight: 0,
    budget: "",
    truckLength: "",
    company: "",
    // adminMobile: '',
    clientMobile: "",
    expiryTime: null,
    advanceClient: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const getClientDetails = () => {
    let config = {
      url: `${ApiUrl?.getUserDetails}?role=user`,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setClientData(res?.data || []);
        }
      },
      (err) => {
        console.error("Error fetching client profile:", err?.message);
      }
    );
  };

  const handleCompanySearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query) {
      const filtered = clientData.filter(
        (item) =>
          item.companyName &&
          item.companyName.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData([]);
    }
  };

  const handleCompanySelect = (company) => {
    setSearchQuery(company.companyName);

    setFormData((prevState) => ({
      ...prevState,
      clientId: company.userId,
      clientName: `${company.firstName} ${company.lastName}`,
      company: company.companyName,
    }));
    setFilteredData([]);
  };

  const createQueryHandler = (e) => {
    setIsLoading(true);
    e.preventDefault();
    const userid = JSON.parse(sessionStorage.getItem("roleDetails"));
    const { contact, _id } = userid;
    // const adminMobile = JSON.parse(sessionStorage.getItem('adminMobile'));
    // console.log("useriduserid", contact, _id);

    const config = {
      url: ApiUrl.createQuery,
      method: "POST",
      body: {
        ...formData,
        adminId: _id,
        clientMobile: contact,
        pickupLat: "3456",
        pickupLng: "344",
        dropLat: "2344",
        dropLng: "1233",
      },
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          setIsLoading(false);
          toast.success(res.message || "Query created successfully");
          setFormData({
            clientId: "",
            adminId: "",
            clientName: "",
            branchName: "",
            pickupCity: "",
            dropCity: "",
            materialCategory: "",
            materialDescription: "",
            vehicleType: "",
            materialWeight: 0,
            budget: "",
            truckLength: "",
            company: "",
            // adminMobile: '',
            clientMobile: "",
            advanceClient: "",
            expiryTime: "",
          });
          setSearchQuery("");
          setSearchQueryBranch("");
        }
      },
      (error) => {
        setIsLoading(false);
        toast.error(error.message);
        console.error("Error:", error);
      }
    );
  };

  const getAllBranchHandler = () => {
    const config = {
      url: `${ApiUrl?.getAllBranch}`,
      method: "GET",
    };

    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setBranchData(res?.data || []);
        }
      },
      (err) => {
        toast.error(err.message);
      }
    );
  };

  const handleBranchSearchChange = (e) => {
    const query = e.target.value;
    setSearchQueryBranch(query);

    if (query) {
      const filtered = branchData.filter(
        (item) =>
          item.branchName &&
          item.branchName.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredBranchData(filtered);
    } else {
      setFilteredBranchData([]);
    }
  };

  const handleBranchSelect = (branch) => {
    setSearchQueryBranch(branch.branchName);

    setFormData((prevState) => ({
      ...prevState,
      branchName: branch.branchName,
    }));
    setFilteredBranchData([]);
  };

  const getMaterielHandler = () => {
    let config = {
      url: ApiUrl?.getAllMaterial,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setMaterial(res?.data || []);
        }
      },
      (err) => {
        console.error("Error fetching client profile:", err?.message);
      }
    );
  };

  const getWeightHandler = () => {
    let config = {
      url: ApiUrl?.getAllWeight,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setWeight(res?.data || []);
        }
      },
      (err) => {
        console.error("Error fetching client profile:", err?.message);
      }
    );
  };

  const getTruckHandler = () => {
    let config = {
      url: ApiUrl?.getAllLength,
      method: "GET",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          setTruckLength(res?.data || []);
        }
      },
      (err) => {
        console.error("Error fetching client profile:", err?.message);
      }
    );
  };

  useEffect(() => {
    getClientDetails();
    getAllBranchHandler();
    getMaterielHandler();
    getWeightHandler();
    getTruckHandler();
  }, []);

  return (
    <>
      <TitleChanger title="Create Query" />
      <BreadCrumb pageTitle="Create Query" />
      {/* <h3>Create Your Query</h3> */}

      <form className="main-query" onSubmit={createQueryHandler}>
        <div className="input-box-query">
          <label className="textlabel">Company Name:</label>
          <input
            className="inputQuery"
            type="text"
            name="company"
            value={searchQuery}
            onChange={handleCompanySearchChange}
            placeholder="Search by Company name"
            required
          />

          {filteredData.length > 0 && (
            <div className="suggestions-dropdown">
              {filteredData.map((company) => (
                <div
                  key={company.clientId}
                  className="suggestion-item"
                  onClick={() => handleCompanySelect(company)}
                >
                  <span>{company.companyName}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="input-box-query">
          <label className="textlabel">Client ID:</label>
          <input
            className="inputQuery"
            type="text"
            name="clientId"
            value={formData.clientId}
            placeholder="Enter Client ID..."
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-box-query">
          <label className="textlabel">Client Name:</label>
          <input
            className="inputQuery"
            type="text"
            name="clientName"
            value={formData.clientName}
            placeholder="Enter Client Name..."
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-box-query">
          <label className="textlabel">Branch Name:</label>
          <input
            className="inputQuery"
            type="text"
            name="searchQueryBranch"
            value={searchQueryBranch}
            onChange={handleBranchSearchChange}
            placeholder="Search by branch name"
            required
          />
          {filteredBranchData.length > 0 && (
            <div className="suggestions-dropdown">
              {filteredBranchData.map((branch) => (
                <div
                  key={branch.branchId}
                  className="suggestion-item"
                  onClick={() => handleBranchSelect(branch)}
                >
                  <span>{branch.branchName}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="input-box-query">
          <label className="textlabel">Pickup Location:</label>
          <input
            className="inputQuery"
            type="text"
            name="pickupCity"
            value={formData.pickupCity}
            placeholder="Enter Pickup loaction..."
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-box-query">
          <label className="textlabel">DropUp Location:</label>
          <input
            className="inputQuery"
            type="text"
            name="dropCity"
            value={formData.dropCity}
            placeholder="Enter DropUp location..."
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-box-query">
          <label className="textlabel">Material Category:</label>
          <select
            name="materialCategory"
            value={formData.materialCategory}
            placeholder="Enter Material Category..."
            onChange={handleChange}
          >
            <option value="">Select Material Category</option>
            {material.map((Category) => (
              <option key={Category._id} value={Category.materialCategory}>
                {Category.materialCategory}
              </option>
            ))}
          </select>
        </div>
        <div className="input-box-query">
          <label className="textlabel">Material Description:</label>
          <input
            className="inputQuery"
            type="text"
            name="materialDescription"
            value={formData.materialDescription}
            placeholder="Enter Material decsription..."
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-box-query">
          <label className="textlabel">Vehicle Body Type:</label>
          <select
            name="vehicleType"
            value={formData.vehicleType}
            onChange={handleChange}
            required
          >
            <option value="">Select body type</option>
            {vehicleBodyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
        <div className="input-box-query">
          <label className="textlabel">Material Weight:</label>
          <select
            name="materialWeight"
            value={formData.materialWeight}
            placeholder="Enter material Weight..."
            onChange={handleChange}
          >
            <option value="">Select Material Weight</option>
            {weight.map((weight) => (
              <option key={weight._id} value={weight.value}>
                {weight.materialWeight}
              </option>
            ))}
          </select>
        </div>
        <div className="input-box-query">
          <label className="textlabel">Client Budget:</label>
          <input
            className="inputQuery"
            type="text"
            name="budget"
            value={formData.budget}
            placeholder="Enter Client Budget..."
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-box-query">
          <label className="textlabel">Budget for Vendor:</label>
          <input
            className="inputQuery"
            type="text"
            name="advanceClient"
            value={formData.advanceClient}
            placeholder="Enter Budget for vender..."
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-box-query">
          <label className="textlabel">Truck Length:</label>
          <select
            name="truckLength"
            value={formData.truckLength}
            onChange={handleChange}
          >
            <option value="">Select Truck Length</option>
            {truckLength.map((Truck) => (
              <option key={Truck._id} value={Truck.value}>
                {Truck.trukLength}
              </option>
            ))}
          </select>
        </div>
        <div className="input-box-query">
          <label className="textlabel">Expiry Time:</label>
          <select
            name="expiryTime"
            value={formData.expiryTime}
            onChange={handleChange}
          >
            <option value="">Select Query Expiry Time</option>
            {expiryTime.map((Time) => (
              <option key={Time.value} value={Time.value}>
                {Time.label}
              </option>
            ))}
          </select>
        </div>
        <button className="submitButton" type="submit">
          {isLoading ? "Submitting..." : "Submit Query"}
        </button>
      </form>
    </>
  );
};

export default CreateQuery;
