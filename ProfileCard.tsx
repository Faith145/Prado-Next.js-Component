import React from "react";
import "./my.css";

const ProfileCard: React.FC = () => {
  return (
    <div className="profile-card">
      <img src="https://picsum.photos/200" alt="Profile" />
      <h3>Faith Prado</h3>
      <p>Age: 20</p>
      <p>Hello! I am a passionate learner who enjoys coding and solving problems.</p>
    </div>
  );
};

export default ProfileCard;