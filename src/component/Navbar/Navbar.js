import React, { useState } from "react";
import Box from "@mui/material/Box";
import { Modal, Backdrop } from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import { styled } from "@mui/system";
import { Link } from "react-router-dom";
import { BiMenu } from "react-icons/bi";
import '../../index.css';

const style = {
  position: "absolute",
  top: "12%",
  right: "3%",
  width: "180px",
  height: "140px",
  bgcolor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "5px",
  boxShadow:
    "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
};
const style1 = {
  position: "absolute",
  top: "12%",
  right: "8%",
  width: "200px",
  height: "160px",
  bgcolor: "background.paper",
  border: "none",
  outline: "none",
  borderRadius: "5px",
  boxShadow:
    "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
};

const Userdata = JSON.parse(sessionStorage.getItem("roleDetails"));
// console.log("Userdata", Userdata);

const CustomBackdrop = styled(Backdrop)(({ theme }) => ({
  backgroundColor: "rgba(0, 0, 0, 0)",
}));

const handlerLogOut = () => {
  sessionStorage.clear();
  window.location.href = "/";
};

const Navbar = ({ toggleSidebar }) => {
  const [data, setData] = useState(Userdata);

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [open1, setOpen1] = useState(false);
  const handleOpen1 = () => setOpen1(true);
  const handleClose1 = () => setOpen1(false);


  return (
    <>
      <div className="main1">
        <div style={{ display: "flex", alignItems: "center" }}>
          <div className="sidebar_show_btn" onClick={toggleSidebar}>
            <BiMenu />
          </div>
        </div>
        <div>


          <ul>

          <div style={{ flex: "1",marginTop:"20px", display: "flex", justifyContent: "center",alignContent:"center" }}>
            <h2 style={{color:"#fff",textAlign:"center",marginRight:"190px"}}>BDRL LOGISTICS PRIVATE LIMITED</h2>
            {/* <input
              type="text"
              placeholder="Search"
              className="navbar_input responsive_search"
              style={{ width: "600px",marginRight:"100px", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
            /> */}
          </div>

            {/* searchbar */}
          {/* <li style={{ display: "flex",flex:"2",justifyContent: "center", width: "100%" }}>
            <input
              type="text"
              placeholder="Search"
              className="navbar_input"
            />
          </li> */}

            <li className="navbaricon" onClick={handleOpen1}>
              <i class="fa-regular fa-bell" style={{marginRight:"-20px",fontWeight:"600",fontSize:"1.8rem"}}></i>
            </li>
            <li>
              <button onClick={handleOpen}>
                <i class="fa-regular fa-user"></i>Hello {data?.role}
              </button>
            </li>

            <Modal
              open={open}
              onClose={handleClose}
              BackdropComponent={CustomBackdrop}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <div>
                  <ul className="account-pannel">
                    <li className="account-div1">
                      <img src={data?.uploadImg} width="24" height="24" />
                      <p>
                        {data?.name}
                      </p>
                    </li>
                    <li className="account-div2">
                      <Link to="setting">
                        <SettingsIcon />
                        <p>Settings</p>
                      </Link>
                    </li>
                    <li className="account-div3" onClick={handlerLogOut}>
                      <PowerSettingsNewIcon />
                      <p>Sign out</p>
                    </li>
                  </ul>
                </div>
              </Box>
            </Modal>

            <Modal
              open={open1}
              onClose={handleClose1}
              BackdropComponent={CustomBackdrop}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style1}>
                <div className="notification-model">
                  <div className="notification1">
                    <button>All</button>
                    <button>Unread</button>
                  </div>
                  <div className="notification2">
                    <ul className="notification3">
                      <li>
                        <p>loremsjdkfhds djdjs </p>
                        <p>10mnt ago</p>
                      </li>
                      <li>
                        <p>loremsjdkfhds djdjs djhf df </p>
                        <p>10 minut ago</p>
                      </li>
                      <li>
                        <p>loremsjdkfhds djdjs djhf df </p>
                        <p>10 minut ago</p>
                      </li>
                      <li>
                        <p>loremsjdkfhds djdjs djhf df </p>
                        <p>10 minut ago</p>
                      </li>
                      <li>
                        <p>loremsjdkfhds djdjs djhf df </p>
                        <p>10 minut ago</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </Box>
            </Modal>


          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
