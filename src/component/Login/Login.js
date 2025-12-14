
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ApiUrl, APIRequest } from "../../utils/api";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    // role: "",
  });

  const changeInputHandler = (e) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({ ...prev, [name]: value }));
  };

  async function resetFun() {
    let config = {
      url: ApiUrl?.getDetails,
      method: "get",
    };
    APIRequest(
      config,
      (res) => {
        if (!res?.error) {
          sessionStorage.setItem("roleDetails", JSON.stringify(res?.data));
          navigate("/app/overview");
        }
      },
      (err) => {
        if (err?.error) {
          console.log("kjhvwgfvj", err?.message);
        }
      }
    );
  }

  const loginAuth = async () => {
    setIsLoading(true);

    let config = {
      url: ApiUrl?.login,
      method: "post",
      body: {
        email: inputValue?.email,
        password: inputValue?.password,
      },
    };

    APIRequest(
      config,
      (res) => {
        setIsLoading(false);
        if (!res?.error) {
          sessionStorage.setItem("data", JSON.stringify(res?.token));
          setInputValue({
            data: "",
            password: "",
          });
          resetFun();
          toast.success(res?.message);
        }
      },
      (err) => {
        setIsLoading(false);
        if (!err?.success) {
          toast.error(err?.message);
        }
      }
    );
  };


  const SubmitHandler = (e) => {
    e.preventDefault();
    if (inputValue?.email === "") {
      toast.error("Email field is required");
    } else if (inputValue?.password === "") {
      toast.error("Password field is required");
    } 
    // else if (!isChecked) {
    //   toast.error("checked the field for the login")
    // } 
    else {
      loginAuth();
    }
  };

  return (
    <>
      <div className="admin">
        <div className="admin_1">
          <div className="img1">
            <img src="images/Frame 1321314952.png" alt="" />
          </div>
          <div className="form_1 form_11">
            <img
              src="images/https___lottiefiles.com_animations_login-w8QV5Bdxgy.gif"
              alt=""
            />
          </div>
        </div>
        <div className="form">
          <div className="form_1 form_12">
            <form >
              <h1>Login</h1>

              <div className="input_box">
                <div className="login">Login Id</div>
                <input
                  onChange={changeInputHandler}
                  type="text"
                  name="email"
                  value={inputValue?.email}
                  placeholder="Enter your Email"
                  required
                />
              </div>
              <div className="input_box">
                <div className="login">Password</div>
                <input
                  onChange={changeInputHandler}
                  type="text"
                  value={inputValue?.password}
                  name="password"
                  placeholder="Enter Password"
                  required
                />
              </div>
              <div className="btn">
              <button
                onClick={SubmitHandler}
                className="button"
                type="submit"
              >
                {isLoading ? <span>Processing...</span> : <span>Login</span>}
              </button>
            </div>
            </form>
            <div className="Remember-forget">
{/* 
              <label>
                <input
                  style={{ cursor: "pointer" }}
                  type="checkbox"
                  name="isChecked"
                  checked={isChecked}
                  onChange={(e) => setIsChecked(e.target.checked)}
                />
                Remember me
              </label> */}

              <Link to="/forgot-password" style={{textAlign:"center"}}>Forgot Password?</Link>
            </div>

            
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
