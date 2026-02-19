import React from "react";

type UserCardProps = {
  name: string;
  role: "user" | "admin";
  verified: boolean;
};

const UserCard = ({ name, role, verified }: UserCardProps) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <h1>{name}</h1>
      <p>{role}</p>
      <p>{verified ? "Verified" : "Not Verified"}</p>
    </div>
  );
};

export default UserCard;
