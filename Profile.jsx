import "../styles/Profile.css";

function Profile() {


const user = JSON.parse(localStorage.getItem("user"));

return (

<div className="profile-container">

<div className="profile-box">

<h1>👤 My Profile</h1>

<h3>Name : {user?.name}</h3>

<h3>Email : {user?.email}</h3>

<h3>Role : {user?.role}</h3>

<h3>Credit Score : 720</h3>

<h3>KYC Status : Verified ✅</h3>

<h3>Loan Eligibility : ₹1,00,000</h3>

</div>

</div>

);

}

export default Profile;