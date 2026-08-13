import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast, Zoom } from "react-toastify";

const Update = () => {
  let [ename, setEname] = useState("");
  let [email, setEmail] = useState("");
  let [designation, setDesignation] = useState("");

  let { id } = useParams();
  let navigate = useNavigate();

  useEffect(() => {
    let getData = async () => {
      try {
        let { data } = await axios.get(
          "http://localhost:4000/employees/" + id
        );

        setEname(data.ename);
        setEmail(data.email);
        setDesignation(data.designation);
      } catch (error) {
        toast.error("Failed to load employee details!", {
          position: "top-center",
          autoClose: 3000,
          theme: "colored",
          transition: Zoom,
        });
      }
    };

    getData();
  }, [id]);

  let handlesubmit = async (e) => {
    e.preventDefault();

    if (!ename.trim()) {
      toast.warn("Please enter employee name!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
      return;
    }

    if (!email.trim()) {
      toast.warn("Please enter email!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
      return;
    }

    if (!designation.trim()) {
      toast.warn("Please enter designation!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
      return;
    }

    try {
      await axios.put(
        "http://localhost:4000/employees/" + id,
        {
          ename,
          email,
          designation,
        }
      );

      toast.success("Employee Updated Successfully!", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
        transition: Zoom,
      });

      setTimeout(() => {
        navigate("/viewall");
      }, 2000);
    } catch (error) {
      toast.error("Failed to update employee!", {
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

      {/* Update Card */}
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
        <div
          style={{
            textAlign: "center",
            marginBottom: "28px",
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "27px",
              letterSpacing: "0.5px",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
            }}
          >
            Update Employee
          </h2>

          <p
            style={{
              marginTop: "8px",
              marginBottom: 0,
              color: "rgba(255, 255, 255, 0.75)",
              fontSize: "14px",
            }}
          >
            Update employee information
          </p>
        </div>

        <form onSubmit={handlesubmit}>
          {/* Name */}
          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>Employee Name</label>

            <input
              style={inputStyle}
              type="text"
              placeholder="Enter employee name"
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
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
            />
          </div>

          {/* Update Button */}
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
                "linear-gradient(135deg, rgba(217, 119, 6, 0.9), rgba(234, 88, 12, 0.9))",

              boxShadow: "0 7px 18px rgba(0, 0, 0, 0.25)",
              transition: "all 0.25s ease",
            }}
          >
            Update Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default Update;