import React, { useState } from "react";
import CaptchaCanvas from "./CaptchaCanvas";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaText, setCaptchaText] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!captchaInput || captchaInput.trim().toUpperCase() !== captchaText.trim().toUpperCase()) {
      setMsg("Captcha does not match");
      return;
    }

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setMsg("Login successful");
      // Save token or user as needed: localStorage.setItem('token', data.token)
    } catch (err) {
      setMsg("Login failed: " + err.message);
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      {msg && <div className="msg">{msg}</div>}
      <form onSubmit={submit}>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>

        <label>Captcha
          <CaptchaCanvas text={captchaText} setText={setCaptchaText} />
        </label>

        <label>Enter captcha<input value={captchaInput} onChange={e=>setCaptchaInput(e.target.value)} /></label>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
