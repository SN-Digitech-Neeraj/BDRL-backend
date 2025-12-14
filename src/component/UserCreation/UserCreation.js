
import React, { useState } from "react";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from '../Breadcrumb/index'
import VendorCreation from "./VendorCreation";
import ClientCreation from "./ClientCreation";

const UserCreation = () => {
  const viewData = ["Client Creation", "Vendor Creation"];
  const [selectedValue, setSelectedValue] = useState("Client Creation");

  return (
    <>

      <TitleChanger title="User Creation" />
      <BreadCrumb pageTitle="User Creation " />

      <div className="Usercreation_butt1">
        {viewData?.map((value) => (
          <button
            className={`report_butt ${value === selectedValue ? "active" : ""}`}
            onClick={() => setSelectedValue(value)}
          >
            {value}
          </button>
        ))}
      </div>

      {selectedValue === "Client Creation" ? (
        <>
          <ClientCreation />
        </>
      ) : (
        <>
          <VendorCreation />
        </>
      )}
    </>
  );
};

export default UserCreation;
