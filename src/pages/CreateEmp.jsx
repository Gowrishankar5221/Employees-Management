import axios from "axios";
import React, { useState } from "react";
import { ToastContainer, Zoom, toast } from "react-toastify";

const CreateEmp = () => {
  let [ename, setEname] = useState("");
  let [email, setEmail] = useState("");
  let [designation, setDesignation] = useState("");

  let handlesubmit = async (e) => {
    e.preventDefault();

    if (!ename.trim()) {
      toast.warn("Please Enter valid Employee Name", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
      return;
    }

    if (!email.trim()) {
      toast.warn("Please Enter valid Email", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
      return;
    }

    if (!designation.trim()) {
      toast.warn("Please Enter valid Designation", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
      return;
    }

    let newemployee = {
      ename,
      email,
      designation,
    };

    try {
      await axios.post(
        "http://localhost:4000/employees",
        newemployee
      );

      toast.success("New Employee Registered Successfully!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });

      // Clear form after successful registration
      setEname("");
      setEmail("");
      setDesignation("");
    } catch (error) {
      toast.error("Failed to Register Employee!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
    }
  };

  const inputStyle = {
    width: "100%",
    marginTop: "8px",
    padding: "12px 14px",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "10px",
    outline: "none",
    color: "#ffffff",
    background: "rgba(255, 255, 255, 0.12)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    boxSizing: "border-box",
    fontSize: "14px",
  };

  const labelStyle = {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "15px",
  };

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px 15px",
      }}
    >
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Zoom}
      />

      {/* Main Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          padding: "32px",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          borderRadius: "20px",

          background: "rgba(255, 255, 255, 0.12)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",

          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.3)",
          boxSizing: "border-box",
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h2
            style={{
              margin: "0 0 8px",
              color: "#ffffff",
              fontSize: "27px",
              letterSpacing: "0.5px",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
            }}
          >
            Register Employee
          </h2>

          <p
            style={{
              margin: 0,
              color: "rgba(255, 255, 255, 0.75)",
              fontSize: "14px",
            }}
          >
            Add a new employee to the system
          </p>
        </div>

        <form onSubmit={handlesubmit}>
          {/* Employee Name */}
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Employee Name</label>

            <input
              style={inputStyle}
              type="text"
              placeholder="Enter employee name"
              required
              value={ename}
              onChange={(e) => setEname(e.target.value)}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Email</label>

            <input
              style={inputStyle}
              type="email"
              placeholder="Enter email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Designation */}
          <div style={{ marginBottom: "25px" }}>
            <label style={labelStyle}>Designation</label>

            <input
              style={inputStyle}
              type="text"
              placeholder="Enter designation"
              required
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "13px",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              borderRadius: "10px",

              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "700",

              cursor: "pointer",

              background:
                "linear-gradient(135deg, rgba(15, 118, 110, 0.9), rgba(2, 132, 199, 0.9))",

              boxShadow: "0 7px 18px rgba(0, 0, 0, 0.25)",
              transition: "all 0.25s ease",
            }}
          >
            Register Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEmp;