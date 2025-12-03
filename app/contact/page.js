"use client";

import { useEffect, useState } from "react";

export default function ContactPage() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://backend.polegrid.com/api/contact")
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
        Contact – Submitted Messages
      </h2>

      {/* TABLE */}
      <div className="overflow-auto bg-white shadow-lg rounded-xl border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-green-700 text-white text-sm uppercase">
            <tr>
              <th className="p-3">SN</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Message</th>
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
                <td className="p-3 font-semibold text-gray-700">{item.name}</td>
                <td className="p-3">{item.email}</td>
                <td className="p-3 truncate max-w-[250px]">{item.message}</td>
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
          <div className="bg-white w-full max-w-2xl p-6 rounded-2xl shadow-2xl animate-fadeIn border border-gray-200">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-green-700">
                Message From {selected.name}
              </h3>
              <button
                onClick={() => setSelected(null)}
                className="text-red-600 text-2xl font-bold hover:scale-110 transition"
              >
                ×
              </button>
            </div>

            {/* DETAILS */}
            <div className="mb-6 text-gray-700 text-sm">
              <p className="mb-2">
                <strong>Email:</strong> {selected.email}
              </p>

              <p className="mb-2">
                <strong>Date:</strong>{" "}
                {new Date(selected.createdAt).toLocaleString()}
              </p>

              <p className="mt-4">
                <strong>Message:</strong>
                <div className="mt-2 p-3 bg-gray-100 rounded-lg text-gray-800">
                  {selected.message}
                </div>
              </p>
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
