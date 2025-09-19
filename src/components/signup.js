import React from "react";

export default function Signup() {
  return (
    <div
      style={{
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        border: "5px black solid",
        borderRadius: "15px"
      }}
    >
      <h1>Signup Page</h1>
      <form>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          style={{ padding: "5px", textAlign: "center", margin: "15px" }}
          required
        />
        <br />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          style={{ padding: "5px", textAlign: "center", margin: "15px" }}
          required
        />
        <br />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          style={{ padding: "5px", textAlign: "center", margin: "15px" }}
          required
        />
        <br />

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          style={{ padding: "5px", textAlign: "center", margin: "15px" }}
          required
        />
        <br />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
