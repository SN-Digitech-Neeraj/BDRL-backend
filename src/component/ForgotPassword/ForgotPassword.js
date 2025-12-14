import React, { useState } from "react";
import { ApiUrl, APIRequest } from "../../utils/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { findAllByDisplayValue } from "@testing-library/react";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [statusCode, setStatusCode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputType, setInputType] = useState("password");

  const [inputValue, setInputValue] = useState({
    email: "",
  });

  const [resetInputValue, setResetInputValue] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const changeInputHandler = (e) => {
    setInputValue({ ...inputValue, [e.target.name]: e.target.value });
    setResetInputValue({ ...resetInputValue, [e.target.name]: e.target.value });
  };

  const validatePasswords = () => {
    if (!(resetInputValue.password.length >= 4)) {
      setIsLoading(false);
      return "Password must be at least 4 characters long.";
    }
    if (resetInputValue.password !== resetInputValue.confirmPassword) {
      setIsLoading(false);
      return "Passwords  not match.";
    }
    return null;
  };

  const emailVerifyHandler = (e) => {
    e.preventDefault();
    if (inputValue.email === "") {
      setIsLoading(false);
      toast.error("Email field is required");
    } else {
      emailVerifyAuth();
    }
  };

  const emailVerifyAuth = () => {
    setIsLoading(true);
    let config = {
      url: ApiUrl?.forgotPassword,
      method: "post",
      body: JSON.stringify({ email: inputValue.email }),
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        // console.log("emailVerifyAuth", res);

        if (!res?.error) {
          setStatusCode(true);
          setResetInputValue({ email: inputValue.email });
          toast.success(res?.message);
        } else {
          toast.error(res?.message);
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    );
  };

  const resetPasswordAuth = () => {
    setIsLoading(true);

    const validationError = validatePasswords();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    let config = {
      url: ApiUrl?.resetPassword,
      method: "post",
      body: JSON.stringify(resetInputValue),
    };
    // console.log("resetInputValueresetInputValue", config);

    APIRequest(
      config,
      (res) => {
        // console.log("12345678sdfghj", res);

        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
          navigate("/login");
        } else {
          toast.error(res?.message);
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    );
  };

  const resendOtp = () => {
    setIsLoading(true);

    const config = {
      url: ApiUrl?.resendOtp,
      method: "post",
      body: {
        email: resetInputValue?.email,
        role: "superAdmin",
      },
    };
    APIRequest(
      config,
      (res) => {
        console.log("resendOtp", res);
        setIsLoading(false);
        if (!res?.error) {
          toast.success(res?.message);
        } else {
          toast.error(res?.message);
        }
      },
      (err) => {
        setIsLoading(false);
        toast.error(err?.message);
      }
    );
  };

  const resetPasswordHandler = (e) => {
    e.preventDefault();
    if (resetInputValue.email === "") {
      toast.error("Email field is required");
    } else if (resetInputValue.otp === "") {
      toast.error("OTP field is required");
    } else if (resetInputValue.password === "") {
      toast.error("Password field is required");
    } else {
      resetPasswordAuth();
    }
  };

  return (
    <div className="admin">
      <div className="admin_1">
        <div className="img1">
          <img src="images/Frame 1321314952.png" alt="Logo" />
        </div>
        <div className="form_1 form_11">
          <img
            src="images/https___lottiefiles.com_animations_login-w8QV5Bdxgy.gif"
            alt="Animation"
          />
        </div>
      </div>
      <div className="form">
        <div className="form_1 form_12">
          {!statusCode ? (
            <form onSubmit={emailVerifyHandler}>
              <h1>Forgot Password</h1>
              <div className="input_box">
                <div className="login">Email</div>
                <input
                  type="text"
                  name="email"
                  // value={inputValue.email}
                  onChange={(e) => changeInputHandler(e)}
                  placeholder="Enter email address"
                  required
                />
              </div>
              <div className="btn">
                <button className="button" type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <span>Processing...</span>
                  ) : (
                    <span>Request OTP</span>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={resetPasswordHandler}>
              <h1>Reset Password</h1>
              <div className="input_box">
                <div className="login">Email</div>
                <input
                  onChange={(e) => changeInputHandler(e)}
                  type="text"
                  name="email"
                  placeholder="Email"
                />
              </div>
              <div className="input_box">
                <div className="login">OTP</div>
                <input
                  type={inputType}
                  onChange={(e) => changeInputHandler(e)}
                  placeholder="Enter Valid OTP"
                  name="otp"
                />
              </div>
              <div className="input_box">
                <div className="login">New Password</div>
                <input
                  type={inputType}
                  onChange={(e) => changeInputHandler(e)}
                  placeholder="New Password"
                  name="password"
                />
              </div>
              <div className="input_box">
                <div className="login">Confirm New Password</div>
                <input
                  type={inputType}
                  onChange={(e) => changeInputHandler(e)}
                  placeholder="Confirm New Password"
                  name="confirmPassword"
                />
              </div>
              <div className="Remember-forget">
                <label>
                  <input type="checkbox" name="" />
                  Remember me
                </label>
                <span
                  onClick={resendOtp}
                  disabled={isLoading}
                  style={{ color: "blue" }}
                >
                  Resend OTP
                </span>
              </div>
              <div className="btn">
                <button className="button" type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <span>Processing...</span>
                  ) : (
                    <span>Reset Password</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
