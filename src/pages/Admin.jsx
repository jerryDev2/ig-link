import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Admin() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    fetch("https://ig-link-backend.onrender.com/api/activities")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch activities");
        return response.json();
      })
      .then((data) => {
        setRecords(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Could not load activity records.");
        setLoading(false);
      });
  }, []);

  const filteredRecords = records.filter((record) =>
    `${record.userId} ${record.ipAddress} ${record.country || ""} ${
      record.state || ""
    } ${record.city || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const handleClearHistory = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear all account history? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        "https://ig-link-backend.onrender.com/api/admin/clear-history",
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const result = await response.text();

      if (!response.ok) {
        alert(result || "Failed to clear account history.");
        return;
      }

      setRecords([]);
      setSelectedRecord(null);

      alert("Account history cleared successfully!");
    } catch (error) {
      console.error("Error clearing history:", error);
      alert("Unable to connect to the server.");
    }
  };
  return (
    <div className="min-h-screen bg-white p-2 sm:p-4 font-sans">
      {/* TOP BUTTONS */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Link to="/admin-settings">
          <button className="bg-blue-600 text-white text-[10px] sm:text-xs px-3 py-2 rounded">
            Admin Settings
          </button>
        </Link>
        <Link to="/change-password">
          <button
            type="button"
            className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs sm:text-sm px-3 py-2 rounded"
          >
            Change Password
          </button>
        </Link>

        <button
          type="button"
          onClick={handleClearHistory}
          className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm px-3 py-2 rounded"
        >
          Clear Account History
        </button>
      </div>

      {/* TITLE */}
      <div className="mb-3">
        <h1 className="text-base sm:text-lg font-bold text-gray-800">
          Account Activity History
        </h1>
        <p className="text-[10px] sm:text-xs text-gray-500">
          Monitor registration activity on your application.
        </p>
      </div>

      {/* SEARCH */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Search User ID, IP, country or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded px-2 py-2 text-[10px] sm:text-xs w-full md:w-80 outline-none focus:border-blue-500"
        />
      </div>

      {/* TABLE */}
      <div className="w-full">
        <table className="w-full table-fixed text-[8px] sm:text-[11px] text-left border-collapse">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="border p-1 w-[25%]">Username</th>
              <th className="border p-1 w-[15%]">Password</th>
              <th className="border p-1 w-[5%]">ID</th>
              <th className="border p-1 w-[13%]">IP</th>
              <th className="border p-1 w-[12%]">Country</th>
              <th className="border p-1 w-[10%]">State</th>
              <th className="border p-1 w-[10%]">City</th>
              <th className="border p-1 w-[8%]">Lat.</th>
              <th className="border p-1 w-[8%]">Long.</th>
              <th className="border p-1 w-[12%]">Date</th>
              <th className="border p-1 w-[8%]">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="10" className="text-center p-3">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && error && (
              <tr>
                <td colSpan="10" className="text-center p-3 text-red-500">
                  {error}
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="border p-1 break-all">{record.username}</td>
                  <td className="border p-1 break-all">{record.password}</td>
                  <td className="border p-1 break-all">{record.id}</td>
                  <td className="border p-1 break-all">
                    {record.ipAddress || "N/A"}
                  </td>
                  <td className="border p-1 break-words">
                    {record.country || "N/A"}
                  </td>
                  <td className="border p-1 break-words">
                    {record.state || "N/A"}
                  </td>
                  <td className="border p-1 break-words">
                    {record.city || "N/A"}
                  </td>
                  <td className="border p-1 break-all">
                    {record.latitude ?? "N/A"}
                  </td>
                  <td className="border p-1 break-all">
                    {record.longitude ?? "N/A"}
                  </td>
                  <td className="border p-1 break-words">
                    {record.loginDate
                      ? new Date(record.loginDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="border p-1">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="bg-blue-500 text-white px-1 py-1 rounded text-[7px] sm:text-[10px] w-full"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

            {!loading && !error && filteredRecords.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center p-3 text-gray-500">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* DETAILS MODAL */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 z-50">
          <div className="bg-white rounded-md p-4 w-full max-w-md max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-base">Activity Details</h2>
              <button
                onClick={() => setSelectedRecord(null)}
                className="text-gray-500 text-2xl"
              >
                ×
              </button>
            </div>

            {Object.entries(selectedRecord).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between border-b py-2 text-xs gap-3"
              >
                <span className="font-semibold capitalize">
                  {key.replace(/([A-Z])/g, " $1")}
                </span>
                <span className="text-gray-600 break-all text-right">
                  {value ?? "N/A"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
