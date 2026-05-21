import { useState } from "react";
import { useParams } from "react-router-dom";

function ApplyForm() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.resume === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="form-container">
      <h1>Apply for Job {id}</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        /><br></br>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        /><br></br>

        <textarea
          name="resume"
          placeholder="Paste Resume"
          value={formData.resume}
          onChange={handleChange}
        /><br></br>

        <button type="submit">Submit</button>
      </form>

      {success && <h3>Application Submitted Successfully</h3>}
    </div>
  );
}

export default ApplyForm;