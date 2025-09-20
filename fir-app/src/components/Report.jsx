import React, { useEffect, useState } from "react";

export default function Report() {
  const [firs, setFirs] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    try {
      const res = await fetch("/api/firs");
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setFirs(data);
    } catch (err) {
      setMsg("Load error: " + err.message);
    }
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!window.confirm("Delete this FIR?")) return;
    try {
      const res = await fetch(`/api/fir/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(await res.text());
      setMsg("Deleted");
      load();
    } catch (err) { setMsg("Delete error: " + err.message); }
  };

  const exportCSV = () => {
    const header = ["FIR Number","Complainant","Mobile","District","Police Station"];
    const rows = firs.map(f => [f.firNumber||"", f.complainantName||"", f.complainantMobile||"", f.district||"", f.policeStation||""]);
    const csv = [header, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "firs.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2>FIR Report</h2>
      {msg && <div className="msg">{msg}</div>}
      <div style={{marginBottom:8}}>
        <button onClick={exportCSV}>Export CSV</button>
        <button onClick={load} style={{marginLeft:8}}>Reload</button>
      </div>
      <table className="table">
        <thead><tr><th>FIR No</th><th>Complainant</th><th>Mobile</th><th>District</th><th>PS</th><th>Actions</th></tr></thead>
        <tbody>
          {firs.length === 0 && <tr><td colSpan="6">No FIRs</td></tr>}
          {firs.map(f => (
            <tr key={f.id}>
              <td>{f.firNumber}</td>
              <td>{f.complainantName}</td>
              <td>{f.complainantMobile}</td>
              <td>{f.district}</td>
              <td>{f.policeStation}</td>
              <td>
                <button onClick={()=>window.location = `/fir?edit=${f.id}`}>Edit</button>
                <button onClick={()=>del(f.id)} style={{marginLeft:8}}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
