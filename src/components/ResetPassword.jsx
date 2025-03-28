import { useState } from "react";

export default function ResetPassword() {
  const [step, setStep] = useState(1);
  const [contact, setContact] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const sendOTP = () => {
    if (!contact.match(/^[0-9]{10}$|^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("Enter a valid email or 10-digit mobile number");
      return;
    }
    setError("");
    alert("OTP sent successfully to " + contact);
    setStep(2);
  };

  const verifyOTP = () => {
    if (otp !== "123456") {
      setError("Invalid OTP. Try again!");
      return;
    }
    setError("");
    alert("OTP verified! You are logged in.");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4 text-center">
          {step === 1 ? "Reset Password" : "Enter OTP"}
        </h2>
        {step === 1 ? (
          <>
            <input
              type="text"
              placeholder="Enter Email or Mobile Number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="mb-3 border p-2 w-full rounded"
            />
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            <button className="w-full bg-green-500 text-white p-2 rounded" onClick={sendOTP}>
              Send OTP
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="mb-3 border p-2 w-full rounded"
            />
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
            <button className="w-full bg-green-500 text-white p-2 rounded" onClick={verifyOTP}>
              Verify OTP
            </button>
          </>
        )}
      </div>
    </div>
  );
}
