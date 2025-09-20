import React, { useState } from "react";

// Example registerUser function
const registerUser = async (form, photo) => {
  const fd = new FormData();
  fd.append("firstName", form.firstName);
  fd.append("lastName", form.lastName);
  fd.append("mobileNumber", form.mobile);
  fd.append("email", form.email);
  fd.append("password", form.password);
  fd.append("photo", photo);

  const res = await fetch("/api/users/register", {
    method: "POST",
    body: fd
  });

  if (!res.ok) {
    const errorText = await res.clone().text();
    throw new Error(errorText || "Registration failed");
  }

  return "Registered successfully — go to Login";
};

const validateImage = (file) => {
  if (!file) return "Please select photo";
  const okTypes = ["image/jpeg", "image/jpg", "image/png"];
  if (!okTypes.includes(file.type)) return "Only JPG/JPEG/PNG allowed";
  if (file.size > 1_000_000) return "Max 1MB photo size";
  return null;
};

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    password: "",
    confirm: ""
  });
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    setPhoto(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(""); // clear previous messages

    // Client-side validation
    const errs = {};
    if (!form.firstName) errs.firstName = "Required";
    if (!/^\d{10}$/.test(form.mobile)) errs.mobile = "Mobile must be 10 digits";
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    if (form.password.length < 6) errs.password = "At least 6 characters";
    if (form.password !== form.confirm) errs.confirm = "Passwords do not match";
    const imgErr = validateImage(photo);
    if (imgErr) errs.photo = imgErr;

    setErrors(errs);
    if (Object.keys(errs).length) return;

    try {
      const response = await registerUser(form, photo);
      setMsg(response); // show success message from backend
      setErrors({});
      setForm({
        firstName: "",
        lastName: "",
        mobile: "",
        email: "",
        password: "",
        confirm: ""
      });
      setPhoto(null);
    } catch (error) {
      setMsg("Error: " + error.message);
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>
      {msg && <div className="msg">{msg}</div>}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>
          First name
          <input name="firstName" value={form.firstName} onChange={onChange} />
        </label>
        {errors.firstName && <div className="err">{errors.firstName}</div>}

        <label>
          Last name
          <input name="lastName" value={form.lastName} onChange={onChange} />
        </label>

        <label>
          Mobile
          <input name="mobile" value={form.mobile} onChange={onChange} />
        </label>
        {errors.mobile && <div className="err">{errors.mobile}</div>}

        <label>
          Email
          <input name="email" value={form.email} onChange={onChange} />
        </label>
        {errors.email && <div className="err">{errors.email}</div>}

        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={onChange} />
        </label>
        {errors.password && <div className="err">{errors.password}</div>}

        <label>
          Confirm Password
          <input type="password" name="confirm" value={form.confirm} onChange={onChange} />
        </label>
        {errors.confirm && <div className="err">{errors.confirm}</div>}

        <label>
          Photo (JPG/PNG, &lt;1MB)
          <input type="file" accept="image/*" onChange={handlePhoto} />
        </label>
        {errors.photo && <div className="err">{errors.photo}</div>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
