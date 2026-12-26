import React, { useState, useEffect } from "react";
import "./AdminSettings.css";

function AdminSettings() {
    useEffect(() => {
      fetch("https://ig-link-backend.onrender.com/api/admin/profile", {
        method: "GET",
        credentials: "include",
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Unable to load admin details");
          }
          return response.json();
        })
        .then((data) => {
          setSettings((previousSettings) => ({
            ...previousSettings,
            adminEmail: data.email,
            name: data.username,
          }));
        })
        .catch((error) => {
          console.error("Error loading admin details:", error);
        });
    }, []);
  const [settings, setSettings] = useState({
    adminEmail: "",
    name: "",
    voteCounted: "5678",
    totalVote: "5688",
    designTemplate: "Design Template 1",
    voteAlert: "On",
    botToken: "",
    chatId: "",
    password: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings({
      ...settings,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings form submitted.");
  };

  const handlePreview = () => {
    alert(`Selected: ${settings.designTemplate}`);
  };

  return (
    <main className="settings-page">
      <form className="settings-container" onSubmit={handleSubmit}>
        <div className="settings-field">
          <label>Admin Email</label>
          <input
            type="email"
            name="adminEmail"
            value={settings.adminEmail}
            onChange={handleChange}
            placeholder="Enter admin email"
          />
        </div>

        <div className="settings-field">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={settings.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>

        <div className="settings-field">
          <label>Vote Counted</label>
          <input
            type="number"
            name="voteCounted"
            value={settings.voteCounted}
            onChange={handleChange}
          />
        </div>

        <div className="settings-field">
          <label>Total Vote</label>
          <input
            type="number"
            name="totalVote"
            value={settings.totalVote}
            onChange={handleChange}
          />
        </div>

        <div className="settings-field">
          <label>Design Template</label>
          <select
            name="designTemplate"
            value={settings.designTemplate}
            onChange={handleChange}
          >
            <option>Design Template 1</option>
            <option>Design Template 2</option>
            <option>Design Template 3</option>
            <option>Design Template 4</option>
          </select>
        </div>

        <button
          type="button"
          className="preview-button"
          onClick={handlePreview}
        >
          Preview Design Template
        </button>

        <div className="settings-field">
          <label>Vote Alert</label>
          <select
            name="voteAlert"
            value={settings.voteAlert}
            onChange={handleChange}
          >
            <option>On</option>
            <option>Off</option>
          </select>
        </div>

        <div className="settings-field">
          <label>Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
          {image && <p>{image.name}</p>}
        </div>

        <p className="settings-instruction">
          To receive vote logs, update the necessary information below.
          <a href="#" onClick={(e) => e.preventDefault()}>
            Click here to learn more.
          </a>
        </p>

        <div className="settings-field">
          <label>Bot Token</label>
          <input
            type="password"
            name="botToken"
            value={settings.botToken}
            onChange={handleChange}
            placeholder="Enter bot token"
          />
        </div>

        <div className="settings-field">
          <label>Chat ID</label>
          <input
            type="text"
            name="chatId"
            value={settings.chatId}
            onChange={handleChange}
            placeholder="Enter chat ID"
          />
        </div>

        <div className="settings-field">
          <label>Enter Password To Complete Upload</label>
          <input
            type="password"
            name="password"
            value={settings.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="settings-submit">
          Submit
        </button>
      </form>
    </main>
  );
}

export default AdminSettings;
