import React from "react";
const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  return (
    <div>
      <h2>User Profile</h2>
      <p><strong>Name:</strong> {user.name || "Guest"}</p>
      <p><strong>Email:</strong> {user.email || "Not Available"}</p>
      <p><strong>Country:</strong> {user.country || "Not Available"}</p>
    </div>
  );
};
export default Profile;
