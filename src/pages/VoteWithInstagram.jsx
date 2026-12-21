import React from "react";
import logo from "../assets/images/ig-3.png";
import logo1 from "../assets/images/meta2.png";
import './VoteWithInstagram.css'
function VoteWithInstagram() {
  return (
    <div className="head">
      
      <div className="imgp">
        <img src={logo} alt="" className="igm" />
        <form className="form">
          <label htmlFor="text" className="text" >Log in to instagram</label>
          <div className="login"> <p>Moblie number, username or email address</p><input type="text" /></div>
          <div className="login2"><p>Password</p> <input type="text" /></div>
          <div className="button1"> <button className="button">Login</button></div>
          <button className="passwordb"><h3>Forgotten password?</h3></button>
         <button className="new"><h3>Create new account</h3></button>
          <div className="meta"> <img src={logo1} alt=""  className="lastlogo"/></div>
         
        </form>
      </div>
    </div>
  );
}

export default VoteWithInstagram;
