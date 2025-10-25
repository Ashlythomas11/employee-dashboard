import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-5 text-gradient fw-bold">
        👩‍💻 Employee Dashboard
      </h2>

      <div className="row g-4">
        {employees.map((emp) => (
          <div key={emp.id} className="col-md-4 col-sm-6">
            <div className="card employee-card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <div className="avatar mb-3">
                  <span className="avatar-circle">{emp.name[0]}</span>
                </div>
                <h5 className="card-title fw-bold text-primary">{emp.name}</h5>
                <p className="card-text text-muted mb-2">{emp.email}</p>
                <span className="badge bg-success">ID: {emp.id}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
