import React, { useState } from "react";

function EmployeeForm() {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    location: "",
    salary: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`✅ Employee Added!\n\nName: ${formData.name}\nDesignation: ${formData.designation}\nLocation: ${formData.location}\nSalary: ₹${formData.salary}`);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0 form-card">
        <div className="card-header text-center text-white fw-bold form-header">
          🧾 Employee Registration Form
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                placeholder="Enter employee name"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Designation</label>
              <input
                type="text"
                className="form-control"
                name="designation"
                placeholder="e.g. Software Engineer"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-control"
                name="location"
                placeholder="e.g. Chennai, Delhi"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Salary (₹)</label>
              <input
                type="number"
                className="form-control"
                name="salary"
                placeholder="Enter salary amount"
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-gradient w-100 fw-bold">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EmployeeForm;
