import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUserMd,
  FaHospitalUser,
  FaHeartbeat,
  FaEnvelope,
  FaTrash,
  FaLock,
} from "react-icons/fa";

import "./App.css";

function App() {

  const API = "http://localhost:8080";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [doctorName, setDoctorName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [email, setEmail] = useState("");

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
      fetchDoctors();
      fetchPatients();
    }

  }, []);

  const login = async () => {

    try {

      const response = await axios.post(`${API}/api/auth/login`, {
        username,
        password,
      });

      localStorage.setItem("token", response.data);

      setIsLoggedIn(true);

      fetchDoctors();
      fetchPatients();

    } catch (error) {
      alert("Invalid Credentials");
      console.log(error);
    }
  };

  const logout = () => {

    localStorage.removeItem("token");
    setIsLoggedIn(false);

  };

  const getHeaders = () => {

    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const fetchDoctors = async () => {

    try {

      const response = await axios.get(
        `${API}/api/doctors`,
        getHeaders()
      );

      setDoctors(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const fetchPatients = async () => {

    try {

      const response = await axios.get(
        `${API}/api/patients`,
        getHeaders()
      );

      setPatients(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const addDoctor = async () => {

    try {

      await axios.post(
        `${API}/api/doctors`,
        {
          doctorName,
          specialization,
          email,
        },
        getHeaders()
      );

      setDoctorName("");
      setSpecialization("");
      setEmail("");

      fetchDoctors();

    } catch (error) {
      console.log(error);
    }
  };

  const addPatient = async () => {

    try {

      await axios.post(
        `${API}/api/patients`,
        {
          patientName,
          age,
          disease,
        },
        getHeaders()
      );

      setPatientName("");
      setAge("");
      setDisease("");

      fetchPatients();

    } catch (error) {
      console.log(error);
    }
  };

  const deleteDoctor = async (id) => {

    try {

      await axios.delete(
        `${API}/api/doctors/${id}`,
        getHeaders()
      );

      fetchDoctors();

    } catch (error) {
      console.log(error);
    }
  };

  const deletePatient = async (id) => {

    try {

      await axios.delete(
        `${API}/api/patients/${id}`,
        getHeaders()
      );

      fetchPatients();

    } catch (error) {
      console.log(error);
    }
  };

  if (!isLoggedIn) {

    return (

      <div className="login-container">

        <div className="login-card">

          <FaLock className="lock-icon" />

          <h1>Doctor Management Login</h1>

          <input
            type="text"
            placeholder="Username"
            className="custom-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="custom-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="custom-btn" onClick={login}>
            Login
          </button>

        </div>

      </div>
    );
  }

  return (

    <div className="main-container">

      <div className="overlay"></div>

      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-5">

          <div>
            <h1 className="main-heading">Doctor Management System</h1>
            <p className="subtitle">JWT Secured Healthcare Dashboard</p>
          </div>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>

        </div>

        <div className="row g-4">

          <div className="col-lg-6">

            <div className="glass-card">

              <div className="card-title-box">
                <FaUserMd className="top-icon" />
                <h2>Add Doctor</h2>
              </div>

              <input
                type="text"
                className="custom-input"
                placeholder="Doctor Name"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
              />

              <input
                type="text"
                className="custom-input"
                placeholder="Specialization"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              />

              <input
                type="email"
                className="custom-input"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button className="custom-btn" onClick={addDoctor}>
                Add Doctor
              </button>

            </div>

          </div>

          <div className="col-lg-6">

            <div className="glass-card">

              <div className="card-title-box">
                <FaHospitalUser className="top-icon" />
                <h2>Add Patient</h2>
              </div>

              <input
                type="text"
                className="custom-input"
                placeholder="Patient Name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />

              <input
                type="number"
                className="custom-input"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />

              <input
                type="text"
                className="custom-input"
                placeholder="Disease"
                value={disease}
                onChange={(e) => setDisease(e.target.value)}
              />

              <button className="custom-btn" onClick={addPatient}>
                Add Patient
              </button>

            </div>

          </div>

        </div>

        <div className="row mt-5 g-4">

          <div className="col-lg-6">

            <div className="glass-card">

              <h2 className="section-title">Doctors</h2>

              {doctors.map((doctor) => (

                <div className="data-card" key={doctor.id}>

                  <div className="d-flex justify-content-between">

                    <div>

                      <div className="d-flex align-items-center gap-2 mb-2">
                        <FaUserMd className="small-icon" />
                        <h4>{doctor.doctorName}</h4>
                      </div>

                      <p>
                        <FaHeartbeat /> {doctor.specialization}
                      </p>

                      <p>
                        <FaEnvelope /> {doctor.email}
                      </p>

                    </div>

                    <button
                      className="delete-btn"
                      onClick={() => deleteDoctor(doctor.id)}
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

          <div className="col-lg-6">

            <div className="glass-card">

              <h2 className="section-title">Patients</h2>

              {patients.map((patient) => (

                <div className="data-card" key={patient.id}>

                  <div className="d-flex justify-content-between">

                    <div>

                      <div className="d-flex align-items-center gap-2 mb-2">
                        <FaHospitalUser className="small-icon" />
                        <h4>{patient.patientName}</h4>
                      </div>

                      <p>Age : {patient.age}</p>
                      <p>Disease : {patient.disease}</p>

                    </div>

                    <button
                      className="delete-btn"
                      onClick={() => deletePatient(patient.id)}
                    >
                      <FaTrash />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;