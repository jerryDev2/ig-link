import { Link } from "react-router-dom";
import "./VoteWithGmail.css";
import { useState } from "react";
import logo1 from "../assets/images/logo_1.png"
import logo2 from "../assets/images/cloud.png";
import logo3 from "../assets/images/video.png";
import logo4 from "../assets/images/microsoft.png";
import logo5 from "../assets/images/logo_5.png";
import logo6 from "../assets/images/logo_6.png";
import logo7 from "../assets/images/logo_7.png";






function VoteWithGmail() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    event.preventDefault();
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
    <main className="google-vote-page">
      <section
        className="google-vote-panel"
        aria-labelledby="google-vote-title"
      >
        <div className="flex justify-center gap-3 items-center mb-10 w-full p-2">
          <img src={logo1} alt="" className="w-10"/>
          <img src={logo2} alt="" className="w-10" />
          <img src={logo3} alt="" className="w-10" />
          <img src={logo4} alt="" className="w-12"/>
          <img src={logo5} alt="" className="w-10"/>
          <img src={logo6} alt="" className="w-10"/>
          <img src={logo7} alt="" className="w-10" />
        </div>
        <h1 id="google-vote-title">Sign in</h1>
        <form className=" google-vote-form" onSubmit={handleLogin}>
          <div className={`google-vote-field${email ? " has-value" : ""}`}>
            <input
              id="demo-email"
              name="email"
              type="email"
              placeholder=" "
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              autoComplete="off"
              required
            />
            <label htmlFor="demo-email">Email address</label>
          </div>
          <div className={`google-vote-field${password ? " has-value" : ""}`}>
            <input
              id="demo-password"
              name="password"
              type="password"
              placeholder=" "
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              autoComplete="off"
              required
            />
            <label htmlFor="demo-password">Password</label>
          </div>
          <label className="google-vote-remember">
            <input type="checkbox" />
            <span>Keep me signed in</span>
          </label>
          <button type="submit">Sign in</button>
          {error && (
            <p className="google-vote-error" role="status">
              {error}
            </p>
          )}
        </form>
        <p className="google-vote-create">
          No account? <Link to="/">Create one!</Link>
        </p>
        <nav className="google-vote-links" aria-label="Sign-in help">
          <Link to="/">Forgot your password?</Link>
        </nav>
      </section>
    </main>
  );
}

export default VoteWithGmail;
