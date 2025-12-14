import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SideBarRoute from "../../routes/Sidebar";
import { FaAngleUp, FaAngleDown } from "react-icons/fa6";
import { MdClose } from "react-icons/md";

const Sidebar = ({ isVisible, toggleSidebar }) => {
  const location = useLocation();
  const [openMainIndex, setOpenMainIndex] = useState(null);
  const [openNestedIndex, setOpenNestedIndex] = useState(null);

  const toggleMainMenu = (i) => {
    setOpenMainIndex((prev) => (prev === i ? null : i));
    setOpenNestedIndex(null);
  };

  const toggleNestedMenu = (key) => {
    setOpenNestedIndex((prev) => (prev === key ? null : key));
  };

  return (
    <div className={`dash_board ${isVisible ? "visible" : "hidden"}`}>
      <div className="dashboard">
        <div className="sidebar_hide_btn" onClick={toggleSidebar}>
          <MdClose />
        </div>
        <div className="img1">
          <img src="/images/Frame 1321314952.png" alt="" />
        </div>
      </div>

      <div className="dash2">
        <ul>
          {SideBarRoute?.map((route, i) => (
            <div key={i} className={route.heading ? "has-heading" : ""}>
              {route.heading && (
                <h4
                  style={{
                    backgroundColor: "#4288f1",
                    textAlign: "left",
                    color: "black",
                    paddingLeft: "20px",
                  }}
                >
                  {route.heading}
                </h4>
              )}

              <li className="dash_1">
                {route.submenu ? (
                  <div
                    className={`side_comp_cont ${
                      openMainIndex === i ? "active-link" : ""
                    }`}
                    onClick={() => toggleMainMenu(i)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: "10px" }}
                    >
                      <div className="image" style={{ margin: "0px 1px" }}>
                        {route.img}
                      </div>
                      <span>{route.name}</span>
                    </div>
                    {route.toggleArrowButton && (
                      <span>
                        {openMainIndex === i ? <FaAngleUp /> : <FaAngleDown />}
                      </span>
                    )}
                  </div>
                ) : (
                  <Link
                    to={route.path}
                    className={`side_comp_cont ${
                      location.pathname === route.path ? "active-link" : ""
                    }`}
                  >
                    <div className="image" style={{ margin: "0px 1px" }}>
                      {route.img}
                    </div>
                    <span>{route.name}</span>
                  </Link>
                )}
              </li>

              {route.submenu && openMainIndex === i && (
                <ul className="sub_menu">
                  {route.submenu.map((submenuItem, j) => (
                    <li key={j} className="sideli">
                      {submenuItem.submenu ? (
                        <>
                          <div
                            className="sideliLink"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              cursor: "pointer",
                            }}
                            onClick={() => toggleNestedMenu(`${i}-${j}`)}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                              }}
                            >
                              <div className="icon">{submenuItem.img}</div>
                              <span>{submenuItem.name}</span>
                            </div>
                            <span>
                              {openNestedIndex === `${i}-${j}` ? (
                                <FaAngleUp />
                              ) : (
                                <FaAngleDown />
                              )}
                            </span>
                          </div>
                          {openNestedIndex === `${i}-${j}` && (
                            <ul className="sub_menu" style={{ paddingLeft: 20 }}>
                              {submenuItem.submenu.map((child, k) => (
                                <li key={k} className="sideli">
                                  <Link
                                    to={child.path}
                                    className={`sideliLink ${
                                      location.pathname === child.path
                                        ? "active-link"
                                        : ""
                                    }`}
                                  >
                                    <div className="icon">{child.img}</div>
                                    <span>{child.name}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        <Link
                          to={submenuItem.path}
                          className={`sideliLink ${
                            location.pathname === submenuItem.path
                              ? "active-link"
                              : ""
                          }`}
                        >
                          <div className="icon">{submenuItem.img}</div>
                          <span>{submenuItem.name}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
