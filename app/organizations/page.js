"use client";

import { useEffect, useState } from "react";

export default function OrganizationsPage() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://backend.polegrid.com/api/organizations")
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
        Organizations – Submitted Forms
      </h2>

      {/* TABLE */}
      <div className="overflow-auto bg-white shadow-lg rounded-xl border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-green-700 text-white text-sm uppercase">
            <tr>
              <th className="p-3">SN</th>
              <th className="p-3">Organization</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Type</th>
              <th className="p-3">Contact Person</th>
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
                <td className="p-3 font-semibold text-gray-700">
                  {item.organizationName}
                </td>
                <td className="p-3">{item.emailAddress}</td>
                <td className="p-3">{item.phoneNumber}</td>
                <td className="p-3">{item.organizationType}</td>
                <td className="p-3">{item.contactPersonName}</td>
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
                {selected.organizationName}
              </h3>
              <button
                onClick={() => setSelected(null)}
                className="text-red-600 text-2xl font-bold hover:scale-110 transition"
              >
                ×
              </button>
            </div>

            {/* SECTION: BASIC DETAILS */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">Organization Details</h4>
              <div className="grid grid-cols-2 gap-4 text-gray-700 text-sm">
                <p><strong>Email:</strong> {selected.emailAddress}</p>
                <p><strong>Phone:</strong> {selected.phoneNumber}</p>
                <p><strong>Address:</strong> {selected.address}</p>
                <p>
                  <strong>Type:</strong>{" "}
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs">
                    {selected.organizationType}
                  </span>
                </p>
              </div>
            </div>

            {/* SECTION: CONTACT PERSON */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">Contact Person</h4>
              <div className="grid grid-cols-2 gap-4 text-gray-700 text-sm">
                <p><strong>Name:</strong> {selected.contactPersonName}</p>
                <p><strong>Email:</strong> {selected.contactPersonEmail}</p>
                <p><strong>Phone:</strong> {selected.contactPersonPhone}</p>
                <p><strong>Designation:</strong> {selected.designation}</p>
              </div>
            </div>

            {/* SECTION: PURPOSE */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">Registration Purpose</h4>
              <p className="text-sm text-gray-800">
                <strong>Process:</strong>{" "}
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs">
                  {selected.registrationProcess}
                </span>
              </p>
            </div>

            {/* SECTION: DOCUMENTS */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-700 mb-2">Documents</h4>
              {selected.documents?.length > 0 ? (
                <ul className="list-disc ml-6 text-sm">
                  {selected.documents.map((doc, i) => (
                    <li key={i}>
                      <a
                        href={doc}
                        target="_blank"
                        className="text-blue-600 underline"
                      >
                        Document {i + 1}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 text-sm">No documents uploaded</p>
              )}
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
