import React, { useState, useEffect } from "react";

function Admin() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedRecord, setSelectedRecord] = useState(null);

  // Fetch activity records from Spring Boot
  useEffect(() => {
    fetch("http://localhost:8080/api/activities")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch activity records");
        }

        return response.json();
      })
      .then((data) => {
        setRecords(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching activities:", error);
        setError("Could not load activity records.");
        setLoading(false);
      });
  }, []);

  // Search records
  const filteredRecords = records.filter((record) =>
    `${record.userId} ${record.ipAddress} ${record.country || ""} ${
      record.state || ""
    } ${record.city || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white p-3 font-sans">
      {/* TOP BUTTONS */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <button
          type="button"
          className="bg-blue-600 text-white text-xs px-3 py-2 rounded"
        >
          Admin Settings
        </button>

        <button
          type="button"
          className="bg-yellow-500 text-white text-xs px-3 py-2 rounded"
        >
          Change Password
        </button>
      </div>

      {/* PAGE TITLE */}
      <div className="mb-4">
        <h1 className="text-lg font-bold text-gray-800">
          Account Activity History
        </h1>

        <p className="text-xs text-gray-500">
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
          className="border border-gray-300 rounded px-3 py-2 text-xs w-full md:w-80 outline-none focus:border-blue-500"
        />
      </div>

      {/* TABLE */}
      <div className="w-full overflow-x-auto border border-gray-200">
        <table className="w-full min-w-[1100px] text-[11px] text-left border-collapse">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">User ID</th>
              <th className="border p-2">IP Address</th>
              <th className="border p-2">Country</th>
              <th className="border p-2">State</th>
              <th className="border p-2">City</th>
              <th className="border p-2">Latitude</th>
              <th className="border p-2">Longitude</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {/* LOADING */}
            {loading && (
              <tr>
                <td colSpan="10" className="text-center p-5">
                  Loading activity records...
                </td>
              </tr>
            )}

            {/* ERROR */}
            {!loading && error && (
              <tr>
                <td colSpan="10" className="text-center p-5 text-red-500">
                  {error}
                </td>
              </tr>
            )}

            {/* RECORDS */}
            {!loading &&
              !error &&
              filteredRecords.length > 0 &&
              filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="border p-2">{record.id}</td>

                  <td className="border p-2">{record.userId}</td>

                  <td className="border p-2">{record.ipAddress || "N/A"}</td>

                  <td className="border p-2">{record.country || "N/A"}</td>

                  <td className="border p-2">{record.state || "N/A"}</td>

                  <td className="border p-2">{record.city || "N/A"}</td>

                  <td className="border p-2">{record.latitude ?? "N/A"}</td>

                  <td className="border p-2">{record.longitude ?? "N/A"}</td>

                  <td className="border p-2">
                    {record.loginDate
                      ? new Date(record.loginDate).toLocaleString()
                      : "N/A"}
                  </td>

                  <td className="border p-2">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-[10px]"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

            {/* NO RECORDS */}
            {!loading && !error && filteredRecords.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center p-5 text-gray-500">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* RECORD DETAILS MODAL */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-md p-5 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg">Activity Details</h2>

              <button
                onClick={() => setSelectedRecord(null)}
                className="text-gray-500 text-xl"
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
