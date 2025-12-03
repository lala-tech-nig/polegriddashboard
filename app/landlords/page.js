"use client";

import { useEffect, useState } from "react";

export default function LandlordsPage() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://backend.polegrid.com/api/landlords") // Replace with your actual endpoint
      .then((res) => res.json())
      .then((json) => {
        const sorted = (json.data || []).sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setData(sorted);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="ml-72 p-6">
      <h2 className="text-3xl font-extrabold mb-6 text-gray-800">
        Landlord/Property Submissions
      </h2>

      {/* TABLE */}
      <div className="overflow-auto bg-white shadow-lg rounded-xl border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-green-700 text-white text-sm uppercase">
            <tr>
              <th className="p-3">SN</th>
              <th className="p-3">Full Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Property Type</th>
              <th className="p-3">Service Type</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {data.map((item, index) => (
              <tr
                key={item._id}
                onClick={() => setSelected(item)}
                className="hover:bg-green-50 cursor-pointer transition"
              >
                <td className="p-3 font-semibold">{index + 1}</td>
                <td className="p-3 font-semibold text-gray-700">{item.fullName}</td>
                <td className="p-3">{item.email}</td>
                <td className="p-3">{item.phoneNumber}</td>
                <td className="p-3">{item.propertyType}</td>
                <td className="p-3">{item.serviceType}</td>
                <td className="p-3 text-gray-500">
                  {new Date(item.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-40 p-4">
          <div className="bg-white w-full max-w-3xl p-6 rounded-2xl shadow-2xl animate-fadeIn border border-gray-200">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-green-700">
                {selected.fullName} – Property Details
              </h3>
              <button
                onClick={() => setSelected(null)}
                className="text-red-600 text-2xl font-bold hover:scale-110 transition"
              >
                ×
              </button>
            </div>

            {/* DETAILS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-sm mb-6">
              <p><strong>Full Name:</strong> {selected.fullName}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Phone:</strong> {selected.phoneNumber}</p>
              <p><strong>Sex:</strong> {selected.sex}</p>
              <p><strong>Property Owner:</strong> {selected.propertyOwnerName}</p>
              <p><strong>Property Address:</strong> {selected.propertyAddress}</p>
              <p><strong>Nearest Bus Stop:</strong> {selected.nearestBusStop}</p>
              <p><strong>Local Government:</strong> {selected.localGovernment}</p>
              <p><strong>State:</strong> {selected.state}</p>
              <p><strong>Property Type:</strong> {selected.propertyType}</p>
              <p><strong>Service Type:</strong> {selected.serviceType}</p>
            </div>

            {/* DOCUMENTS */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">Documents</h4>
              <ul className="list-disc ml-6 text-sm">
                {selected.ownershipDoc && (
                  <li>
                    <a
                      href={selected.ownershipDoc}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      Ownership Document
                    </a>
                  </li>
                )}
                {selected.idPhoto && (
                  <li>
                    <a
                      href={selected.idPhoto}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      ID Photo
                    </a>
                  </li>
                )}
                {!selected.ownershipDoc && !selected.idPhoto && (
                  <li className="text-gray-500">No documents uploaded</li>
                )}
              </ul>
            </div>

            {/* FOOTER */}
            <div className="text-right">
              <button
                onClick={() => setSelected(null)}
                className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ANIMATION */}
      <style>{`
        .animate-fadeIn {
          animation: fadeIn .25s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}
