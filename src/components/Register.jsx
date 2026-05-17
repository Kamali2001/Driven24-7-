import { useState } from "react";

export default function Register() {
  const [role, setRole] = useState("sender");

  return (
    <div className="flex justify-center items-center h-[90vh] bg-gray-100">
      
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-center">
          Register
        </h2>

        <div className="flex mb-4">
          <button
            onClick={() => setRole("sender")}
            className={`w-1/2 py-2 ${role === "sender" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          >
            Sender
          </button>

          <button
            onClick={() => setRole("receiver")}
            className={`w-1/2 py-2 ${role === "receiver" ? "bg-green-500 text-white" : "bg-gray-200"}`}
          >
            Receiver
          </button>
        </div>

        <div className="space-y-3">
          <div>
  <label className="block mb-1">Name</label>
  <input
    className="w-full p-2 border rounded"
    placeholder="Name"
    type="text"
  />
</div>

<div className="mt-3">
  <label className="block mb-1">Address</label>
  <input
    className="w-full p-2 border rounded"
    placeholder="Address"
    type="text"
  />
</div>

<div className="mt-3">
  <label className="block mb-1">Phone</label>
  <input
    className="w-full p-2 border rounded"
    placeholder="Phone"
    type="tel"
  />
</div>
       {role === "receiver" && (
  <>
    <div>
      <label className="block mb-1">License Proof</label>
      <input
        className="w-full p-2 border rounded"
        type="file"
      />
    </div>

    <div className="mt-3">
      <label className="block mb-1">Aadhaar Proof</label>
      <input
        className="w-full p-2 border rounded"
        type="file"
      />
    </div>
  </>
)}

          <button className="w-full bg-black text-white py-2 rounded">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}