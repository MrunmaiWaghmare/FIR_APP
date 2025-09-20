import React, { useState, useEffect } from "react";

const empty = {
  district: "", policeStation: "", act: "", ipcCode: "", typeOfInfo: "",
  placeOfOccur: "", complainantName: "", complainantMobile: "", complainantAddress: ""
};

export default function FIRForm({ editId }) {
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (editId) {
      // load FIR by id
      fetch(`/api/fir/${editId}`).then(r=>r.json()).then(d=>setForm(d)).catch(()=>{});
    }
  }, [editId]);

  const onChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const submit = async (e) => {
    e.preventDefault();
    // basic validation
    if (!form.complainantName) { setMsg("Complainant name required"); return; }
    try {
      const res = await fetch("/api/fir" + (form.id ? `/${form.id}` : ""), {
        method: form.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg("FIR saved");
      setForm(empty);
    } catch (err) {
      setMsg("Save error: " + err.message);
    }
  };

  return (
    <div className="card">
      <h2>{form.id ? "Edit FIR" : "New FIR"}</h2>
      {msg && <div className="msg">{msg}</div>}
      <form onSubmit={submit}>
        <label>District<input name="district" value={form.district} onChange={onChange} /></label>
        <label>Police Station<input name="policeStation" value={form.policeStation} onChange={onChange} /></label>
        <label>Act<input name="act" value={form.act} onChange={onChange} /></label>
        <label>IPC Code<input name="ipcCode" value={form.ipcCode} onChange={onChange} /></label>
        <label>Type of Information<input name="typeOfInfo" value={form.typeOfInfo} onChange={onChange} /></label>
        <label>Place of Occurrence<textarea name="placeOfOccur" value={form.placeOfOccur} onChange={onChange} /></label>
        <label>Complainant Name<input name="complainantName" value={form.complainantName} onChange={onChange} /></label>
        <label>Complainant Mobile<input name="complainantMobile" value={form.complainantMobile} onChange={onChange} /></label>
        <label>Complainant Address<textarea name="complainantAddress" value={form.complainantAddress} onChange={onChange} /></label>

        <button type="submit">Save FIR</button>
      </form>
    </div>
  );
}
