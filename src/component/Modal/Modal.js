import React from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { useState } from "react";
import { useEffect } from "react";

const Model = ({ open, handleClose, style }) => {
  const [complete, setComplete] = useState(false);
  const [iscan, setIsCan] = useState(false);
  const [keep, setkeep] = useState(false);

  useEffect(() => {
    let timer;
    if (open) {
      // Set up a timer to update the state after 5 seconds
      timer = setTimeout(() => {
        setComplete(true);
      }, 6000); // 5000 milliseconds = 5 seconds
    }

    // Cleanup timer if the component unmounts or modal closes
    return () => clearTimeout(timer);
  }, [open, keep]);

  const callfun = () => {
    setIsCan(false);
    setkeep(true);
  };
  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          {iscan ? (
            <>
              <div className="report-main">
                <img
                  src="/images/thinking.gif"
                  height="200px"
                  width="130px"
                  alt="completed-gif"
                />

                <div className="report_main_sub">
                  <p>are you sure you want to cancel the file </p>
                  <p>Preparation?</p>
                </div>

                <div className="report_cancel">
                  <button className="report_cancel1" onClick={handleClose}>
                    Stop Preparing
                  </button>
                  <button className="report_cancel2" onClick={() => callfun()}>
                    Keep Preparing
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              {complete ? (
                <div className="report-main">
                  <img
                    src="/images/completed.gif"
                    height="200px"
                    width="214px"
                    alt="completed-gif"
                  />

                  <div className="report_main_sub">
                    <p>You're file have been downloaded</p>
                    <p>successfully</p>
                  </div>
                </div>
              ) : (
                <div className="report-main">
                  <img
                    src="/images/report_animation1.gif"
                    height="200px"
                    width="214px"
                    alt="animation-gif"
                  />

                  <div className="report_main_sub">
                    <h4>Please wait</h4>
                    <p>while we Prepare You're file...</p>
                  </div>
                  <button
                    className="report-button"
                    onClick={() => setIsCan(true)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}
        </Box>
      </Modal>
    </>
  );
};

export default Model;
