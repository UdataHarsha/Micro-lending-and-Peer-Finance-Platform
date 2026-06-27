import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [loans, setLoans] = useState([]);

  const loadLoans = async () => {
    try {
      const res = await api.get("/loan");
      setLoans(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadLoans();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put("/loan/" + id, { status });
      loadLoans();
    } catch (error) {
      console.error(error);
    }
  };

  return (
   <div className="admin-container">
      <h1>👨‍💼 Admin Dashboard</h1>

     <table className="admin-table">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Months</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {loans.map((loan) => (
            <tr key={loan._id}>
              <td>₹{loan.amount}</td>
              <td>{loan.months}</td>
              <td>{loan.status}</td>
              <td>
               <button
  className="approve-btn"
  onClick={() => updateStatus(loan._id, "Approved")}
>
  Approve
</button>

                <button
  className="reject-btn"
  onClick={() => updateStatus(loan._id, "Rejected")}
>
  Reject
</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;