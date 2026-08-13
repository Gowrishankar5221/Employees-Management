import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Zoom, toast, ToastContainer } from "react-toastify";

const ViewAll = () => {
  let [employees, setEmployees] = useState([]);

  useEffect(() => {
    let getdata = async () => {
      try {
        let { data } = await axios.get("http://localhost:4000/employees");
        setEmployees(data);
      } catch (error) {
        toast.error("Failed to load employee details!", {
          position: "top-center",
          autoClose: 3000,
          theme: "colored",
          transition: Zoom,
        });
      }
    };

    getdata();
  }, []);

  // Delete Employee
  const handleDelete = async (id) => {
    try {
      await axios.delete("http://localhost:4000/employees/" + id);

      // Remove deleted employee from UI
      setEmployees((prevEmployees) =>
        prevEmployees.filter((emp) => emp.id !== id)
      );

      toast.success("Employee Details Deleted Successfully!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
    } catch (error) {
      toast.error("Failed to delete employee!", {
        position: "top-center",
        autoClose: 3000,
        theme: "colored",
        transition: Zoom,
      });
    }
  };

  const buttonStyle = {
    padding: "9px 14px",
    border: "1px solid rgba(255, 255, 255, 0.25)",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "600",
    color: "#ffffff",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    boxShadow: "0 5px 14px rgba(0, 0, 0, 0.2)",
    transition: "all 0.25s ease",
  };

  const linkStyle = {
    color: "#ffffff",
    fontWeight: "600",
    textDecoration: "none",
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "20px 0 40px",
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

      {/* Heading */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: "28px",
            letterSpacing: "1px",
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
          }}
        >
          Employees List
        </h2>

        <p
          style={{
            color: "rgba(255, 255, 255, 0.75)",
            marginTop: "8px",
            fontSize: "14px",
          }}
        >
          Manage all registered employees
        </p>
      </div>

      {/* Table Container */}
      <div
        style={{
          width: "95%",
          maxWidth: "1150px",
          margin: "auto",
          overflowX: "auto",
          borderRadius: "18px",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          background: "rgba(255, 255, 255, 0.10)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.3)",
        }}
      >
        <table
          border="0"
          cellPadding="14"
          cellSpacing="0"
          style={{
            width: "100%",
            minWidth: "850px",
            borderCollapse: "collapse",
            color: "#ffffff",
          }}
        >
          {/* Table Header */}
          <thead>
            <tr
              style={{
                background:
                  "linear-gradient(135deg, rgba(15, 118, 110, 0.9), rgba(2, 132, 199, 0.9))",
              }}
            >
              <th style={{ padding: "16px" }}>ID</th>
              <th style={{ padding: "16px" }}>Employee Name</th>
              <th style={{ padding: "16px" }}>Email</th>
              <th style={{ padding: "16px" }}>Designation</th>
              <th style={{ padding: "16px" }} colSpan="3">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  style={{
                    padding: "35px",
                    textAlign: "center",
                    color: "rgba(255, 255, 255, 0.8)",
                  }}
                >
                  No Employees Found
                </td>
              </tr>
            ) : (
              employees.map((val) => {
                return (
                  <tr
                    key={val.id}
                    style={{
                      borderBottom:
                        "1px solid rgba(255, 255, 255, 0.15)",
                      background: "rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    <td
                      style={{
                        textAlign: "center",
                        fontWeight: "600",
                      }}
                    >
                      {val.id}
                    </td>

                    <td>{val.ename}</td>

                    <td>{val.email}</td>

                    <td>{val.designation}</td>

                    {/* View */}
                    <td style={{ textAlign: "center" }}>
                      <button
                        style={{
                          ...buttonStyle,
                          background:
                            "linear-gradient(135deg, #2563eb, #06b6d4)",
                        }}
                      >
                        <NavLink
                          style={linkStyle}
                          to={"/view-single-emp/" + val.id}
                        >
                          View
                        </NavLink>
                      </button>
                    </td>

                    {/* Update */}
                    <td style={{ textAlign: "center" }}>
                      <button
                        style={{
                          ...buttonStyle,
                          background:
                            "linear-gradient(135deg, #d97706, #f59e0b)",
                        }}
                      >
                        <NavLink
                          style={linkStyle}
                          to={"/update/" + val.id}
                        >
                          Update
                        </NavLink>
                      </button>
                    </td>

                    {/* Delete */}
                    <td style={{ textAlign: "center" }}>
                      <button
                        style={{
                          ...buttonStyle,
                          background:
                            "linear-gradient(135deg, #dc2626, #f43f5e)",
                        }}
                        onClick={() => handleDelete(val.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewAll;