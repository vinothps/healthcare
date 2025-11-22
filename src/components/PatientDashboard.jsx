import React, { useState, useEffect } from "react";
import "./PatientDashboard.css";

const API = import.meta.env.VITE_API_URL;

const PatientDashboard = () => {
  const [wellness, setWellness] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [tip, setTip] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const wellnessRes = await fetch(`${API}/wellness`);
        const remindersRes = await fetch(`${API}/reminders`);
        const tipRes = await fetch(`${API}/tip`);

        setWellness(await wellnessRes.json());
        setReminders(await remindersRes.json());
        const tipResult = await tipRes.json();
        setTip(tipResult.message);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchAllData();
  }, []);

  if (loading) return <h3 style={{ padding: 20 }}>Loading dashboard...</h3>;

  return (
    <div className="dashboard-container">
      <h2 className="title">Patient Dashboard</h2>

      {/* Wellness Cards */}
      <div className="cards">
        <div className="card">
          <h3>Steps Today</h3>
          <p className="value">{wellness.steps}</p>
        </div>

        <div className="card">
          <h3>Sleep Duration</h3>
          <p className="value">{wellness.sleep} hrs</p>
        </div>

        <div className="card">
          <h3>Water Intake</h3>
          <p className="value">{wellness.water} L</p>
        </div>
      </div>

      {/* Preventive Care Reminders */}
      <div className="section">
        <h3>Upcoming Preventive Care</h3>
        <ul className="reminder-list">
          {reminders.map((r) => (
            <li key={r.id} className="reminder-item">
              <span>{r.title}</span>
              <span className="date">{r.date}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Health Tip */}
      <div className="section">
        <h3>Health Tip of the Day</h3>
        <p className="tip">{tip}</p>
      </div>
    </div>
  );
};

export default React.memo(PatientDashboard);
