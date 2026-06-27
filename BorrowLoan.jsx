import { useState } from "react";
import api from "../services/api";
import "../styles/BorrowLoan.css";

function BorrowLoan(){

const [amount,setAmount]=useState("");
const [months,setMonths]=useState("");

const submitLoan=async(e)=>{

e.preventDefault();

try{

await api.post("/loan",{
amount,
months
});

alert("Loan Request Submitted");

setAmount("");
setMonths("");

}catch{

alert("Failed");

}

};

return(

<div className="borrow-container">

<div className="borrow-box">

<h1>💰 Borrow Loan</h1>

<form onSubmit={submitLoan}>

<input
type="number"
placeholder="Loan Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
required
/>

<input
type="number"
placeholder="Repayment Months"
value={months}
onChange={(e)=>setMonths(e.target.value)}
required
/>

<button type="submit">
Apply Loan
</button>

</form>

</div>

</div>

);

}

export default BorrowLoan;