
import React, { useState } from "react";

function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    className: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: .target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Student Details:", formData);
    alert("Form submitted — check console for data!");
    // you can send formData to a server here
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", padding: 20, border: "1px solid #eee", borderRadius: 8 }}>
      <h2>Student Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
            min="1"
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Class</label>
          <input
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <button type="submit" style={{ padding: "8px 14px", borderRadius: 4 }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default StudentForm;

