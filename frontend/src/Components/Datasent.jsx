import React, { useState } from 'react';

const Datasent = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");
  const [isHovered, setIsHovered] = useState(false); // Hover state এর জন্য
  const [isLoading, setIsLoading] = useState(false); // Loading state এর জন্য

  const API_URL = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true); 

    if (!name || !age) {
      alert("All fields are required!");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          age: Number(age),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send data");
      }

      const data = await response.json();
      console.log(data);

      setMessage("✅ Data Sent Successfully!");
      setName("");
      setAge("");
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to send data");
    } finally {
      setIsLoading(false); 
    }
  };

  // বাটন স্টাইল অবজেক্ট
  const buttonStyle = {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: isHovered ? "#2980b9" : "#3498db", 
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "0.3s ease", 
    transform: isHovered ? "scale(1.05)" : "scale(1)",
    boxShadow: isHovered ? "0px 4px 15px rgba(0,0,0,0.2)" : "none",
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Segoe UI, sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#2c3e50" }}>Send Data to FastAPI</h1>

      <form onSubmit={handleSubmit} style={{ maxWidth: "300px", margin: "0 auto" }}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #ddd" }}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "20px", borderRadius: "4px", border: "1px solid #ddd" }}
        />

        <button 
          type="submit" 
          disabled={isLoading}
          onMouseEnter={() => setIsHovered(true)} // Mouse Hover Start
          onMouseLeave={() => setIsHovered(false)} // Mouse Hover End
          style={buttonStyle}
        >
          {isLoading ? "Sending..." : "Submit Now"}
        </button>
      </form>

      <br />
      {message && (
        <div style={{ marginTop: "20px", padding: "10px", borderRadius: "5px", backgroundColor: "#f8f9fa", display: "inline-block" }}>
          <h3 style={{ margin: 0, color: message.includes("✅") ? "#27ae60" : "#c0392b" }}>{message}</h3>
        </div>
      )}
    </div>
  );
};

export default Datasent;