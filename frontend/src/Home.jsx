import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [policy_number, setPolicyNumber] = useState('');
  const [contact_number, setContactNumber] = useState('');
  const [email_address, setEmailAddress] = useState('');
  const [incident_detail, setIncidentDetail] = useState('');

  const [records, setRecords] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8084/applicant', {
        name,
        dob,
        policy_number,
        contact_number,
        email_address,
        incident_detail,
      });

      // Clear form after submission
      setName('');
      setDob('');
      setPolicyNumber('');
      setContactNumber('');
      setEmailAddress('');
      setIncidentDetail('');

      fetchRecords();
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const fetchRecords = async () => {
    try {
      const res = await axios.get('http://localhost:8084');
      setRecords(res.data);
    } catch (error) {
      console.error('Error fetching records:', error);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2 className="text-center mb-4">Insurance Claim Application Form</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Policy Number</label>
            <input
              type="text"
              className="form-control"
              value={policy_number}
              onChange={(e) => setPolicyNumber(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contact Number</label>
            <input
              type="text"
              className="form-control"
              value={contact_number}
              onChange={(e) => setContactNumber(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email_address}
              onChange={(e) => setEmailAddress(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Incident Detail</label>
            <textarea
              className="form-control"
              value={incident_detail}
              onChange={(e) => setIncidentDetail(e.target.value)}
              
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary ">
            Submit
          </button>
        </form>
              <div>
   <table>
         <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>DOB</th>
            <th>Place</th>
            <th>Actions</th>
          </tr>
        </thead>
   </table>
</div>
         
      </div>
    </div>
  );
};

export default Home;
