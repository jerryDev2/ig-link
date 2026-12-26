import React, { useState } from "react";
import logo from "../assets/images/ig-3.png";
import logo1 from "../assets/images/meta2.png";
import "./VoteWithInstagram.css";
function VoteWithInstagram() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Invalid input. Enter your username and password.");
      return;
    }
    setError("");
    try {
      const response = await fetch(
        "https://ig-link-backend.onrender.com/api/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        },
      );
      const data = await response.text();
      console.log(data);
    } catch (error) {
      console.log("Error:", error);
    }
     setError("The email or password you entered is incorrect.");
  };
  return (
    <div className="head">
      <div className="imgp md:mt-50 mt-10">
        <img src={logo} alt="" className="igm" />
        <form className="form" onSubmit={handleLogin}>
          <label htmlFor="text" className="text">
            Log in to instagram
          </label>
          <div className="login relative ">
            {" "}
            <input
              className="peer w-full focus:placeholder-transparent focus:translate-y-1 transition  placeholder:text-[16px] md:placeholder:text-xl"
              type="text"
              placeholder="Mobile number, username or email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />
            <p className=" pointer-events-none absolute left-3 -top-2 bg-white px-1 text-[16px]  md:text-xl opacity-0 peer-focus:opacity-100  transition">
              Mobile number, username or email address
            </p>
          </div>
          <div className="login2 relative">
            <input
              className="peer w-full focus:placeholder-transparent focus:translate-y-1 transition placeholder:text-[16px] md:placeholder:text-xl"
              type="text"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
            <p className=" text-[16px]  md:text-xl  absolute left-3 -top-2 bg-white px-1 text-xl opacity-0 peer-focus:opacity-100  transition">
              Password
            </p>{" "}
          </div>
          <div className="button1">
            {" "}
            <button
              type="submit"
              className="button hover:!bg-[#1717ffee] cursor-pointer"
            >
              Login
            </button>
          </div>
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}
          <button className="passwordb">
            <h3>Forgotten password?</h3>
          </button>
          <button className="new">
            <h3>Create new account</h3>
          </button>
          <div className="meta">
            {" "}
            <img src={logo1} alt="" className="lastlogo" />
          </div>
        </form>
      </div>
    </div>
  );
}

export default VoteWithInstagram;
