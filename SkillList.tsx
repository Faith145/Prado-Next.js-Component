import React from "react";

const SkillList: React.FC = () => {
  const skills = ["JavaScript", "React", "Next.js"];

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Skills</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillList;
