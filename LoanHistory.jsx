import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/LoanHistory.css";

function LoanHistory() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
  const loadLoans = async () => {
    try {
      const res = await api.get("/loan");
      setLoans(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  loadLoans();
}, []);

return (
  <div className="history-container">
    <div className="history-box">
      <h1>📜 Loan History</h1>

      <table>
        <thead>
          <tr>
            <th>Amount</th>
            <th>Months</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {loans.map((loan) => (
            <tr key={loan._id}>
              <td>₹{loan.amount}</td>
              <td>{loan.months}</td>
              <td>{loan.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
 
}

export default LoanHistory;