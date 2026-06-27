import "./../styles/Dashboard.css";

function Dashboard(){

const user=JSON.parse(localStorage.getItem("user"));

const logout=()=>{

localStorage.clear();

window.location.href="/login";

};

return(

<div className="dashboard">

<div className="sidebar">

<h2>💰 Finance</h2>

<button>🏠 Dashboard</button>

<button onClick={()=>window.location.href="/borrow"}>
💵 Borrow Loan
</button>

<button onClick={()=>window.location.href="/history"}>
📜 Loan History
</button>

<button onClick={() => window.location.href="/profile"}>
👤 Profile
</button>
<button
onClick={()=>window.location.href="/admin"}
>
👨‍💼 Admin
</button>

<button onClick={logout}>🚪 Logout</button>

</div>

<div className="content">

<div className="card">

<h1>Welcome {user?.name} 👋</h1>

<h3>Email : {user?.email}</h3>

<h3>Role : {user?.role}</h3>

<h3>Credit Score : 720</h3>

<h3>Loan Status : No Active Loan</h3>

</div>

</div>

</div>

);

}

export default Dashboard;