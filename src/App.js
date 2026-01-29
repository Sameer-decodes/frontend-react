import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const submitForm = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email }),
    });

    alert("Submitted!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Good Morning 🌄</h2>

      <form onSubmit={submitForm}>
        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
          required
        /><br /><br />

        <input
          placeholder="Phone"
          onChange={(e) => setPhone(e.target.value)}
          required
        /><br /><br />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
