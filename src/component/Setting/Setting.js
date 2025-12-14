import React, { useState } from "react";
import { IoSettingsOutline } from "react-icons/io5";
import { PiGreaterThan } from "react-icons/pi";
import { APIRequest, ApiUrl } from "../../utils/api";
import { toast } from "react-toastify";
import TitleChanger from "../../TitleChanger/TitleChanger";
import BreadCrumb from "../Breadcrumb/index"

const Userdata = JSON.parse(sessionStorage.getItem("roleDetails"));
// console.log("UserdataUserdata", Userdata);

const Setting = () => {
  const [data, setData] = useState(Userdata);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState("");




  const viewData = [
    { label: "Basic Information", type: "basic-information" },
    { label: "Passwords", type: "passwords" },
  ];

  const [settingType, setSettingType] = useState("basic-information");

  const handleOpenSetting = (type) => setSettingType(type);

  const updatePasswordHandler = () => {
    if (newPassword !== confirmPassword) {
      return toast.error("New passwords do not match.");
    }

    const config = {
      url: ApiUrl?.updatePassword,
      method: "POST",
      body: {
        "currentPassword": currentPassword,
        "newPassword": newPassword
      }
    };

    APIRequest(
      config,
      (res) => {
        if (!res.error) {
          setNewPassword('');
          setCurrentPassword('');
          setConfirmPassword('');
          // console.log("toast.successtoast.success", res);
          toast.success(res.message);
        }
      },
      (error) => {
        // console.log(error, "errorerrorerrorerror");
        toast.error(error.message);
      }
    );
  };

  return (
    <>
      <TitleChanger title="Setting" />
      <BreadCrumb pageTitle="Setting" />
      <div className="setting_page">
        <div className="setting_page_header">
          <h3>Information & Controls</h3>
          <div className="setting_page_body">
            <div className="head">
              <span>
                <IoSettingsOutline />
              </span>
              <h4>Settings</h4>
              <span>
                <PiGreaterThan />
              </span>
              <h4>Preferences</h4>
            </div>
            <div className="Usercreation_butt1">
              {viewData?.map(({ label, type }) => (
                <button
                  key={type}
                  className={`report_butt ${type === settingType ? "active" : ""
                    }`}
                  onClick={() => handleOpenSetting(type)}
                >
                  {label}
                </button>
              ))}
            </div>
            {settingType === "basic-information" && (
              <div className="basic_information">
                <div className="name">
                  <label htmlFor="">Role</label>
                  <input
                    type="text"
                    value={data.role}
                    placeholder="Enter Role" />
                </div>
                <div className="name">
                  <label htmlFor="">Email</label>
                  <input
                    type="email"
                    value={data.email}
                    placeholder="Enter Email" />
                </div>
                <div className="name">
                  <label htmlFor="">Phone(Optional)</label>
                  <input
                    type="number"
                    value={data.contact}
                    placeholder="Enter Phone" />
                </div>
                <div className="button">
                  <button>Save</button>
                </div>
              </div>
            )}
            {settingType === "passwords" && (
              <div className="basic_information">
                <div className="name">
                  <label htmlFor="">Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter Current Password" />
                </div>
                <div className="name">
                  <label htmlFor="">New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter New Password" />
                </div>
                <div className="name">
                  <label htmlFor="">Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your New Password"
                  />
                </div>
                <div className="button">
                  <button onClick={updatePasswordHandler}>Save</button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default Setting;
