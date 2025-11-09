import { useState } from "react";
import ResultBox from "./ResultBox";
import "./DataForm.css";

export default function DataForm() {
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    address: "",
    address2: "",
    city: "",
    province: "",
    postal: "",
    terms: false
  });

  const [showResult, setShowResult] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowResult(true);
  };

  return (
    <div className="form-wrapper">
      <h1>Data Entry Form</h1>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email"
              name="email" 
              placeholder="Enter email"
              value={formData.email} 
              onChange={handleChange} 
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="fullName">Name</label>
            <input 
              type="text" 
              id="fullName"
              name="fullName" 
              placeholder="Full Name"
              value={formData.fullName} 
              onChange={handleChange} 
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="address">Address</label>
          <input 
            type="text" 
            id="address"
            name="address" 
            placeholder="1234 Main St"
            value={formData.address} 
            onChange={handleChange} 
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="address2">Address 2</label>
          <input 
            type="text" 
            id="address2"
            name="address2" 
            placeholder="Apartment, studio, or floor"
            value={formData.address2} 
            onChange={handleChange} 
          />
        </div>

        <div className="row">
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input 
              type="text" 
              id="city"
              name="city" 
              placeholder="City"
              value={formData.city} 
              onChange={handleChange} 
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="province">Province</label>
            <select 
              id="province"
              name="province" 
              value={formData.province} 
              onChange={handleChange}
              required
            >
              <option value="">Choose...</option>
              <option>Alberta</option>
              <option>British Columbia</option>
              <option>Manitoba</option>
              <option>New Brunswick</option>
              <option>Newfoundland and Labrador</option>
              <option>Nova Scotia</option>
              <option>Ontario</option>
              <option>Prince Edward Island</option>
              <option>Quebec</option>
              <option>Saskatchewan</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="postal">Postal Code</label>
            <input 
              type="text" 
              id="postal"
              name="postal" 
              placeholder="Postal Code"
              value={formData.postal} 
              onChange={handleChange} 
              required
            />
          </div>
        </div>

        <label className="terms">
          <input 
            type="checkbox" 
            name="terms"
            checked={formData.terms} 
            onChange={handleChange} 
            required
          />
          Agree Terms & Condition?
        </label>

        <button type="submit" className="submitBtn">Submit</button>
      </form>

      {showResult && <ResultBox data={formData} />}
    </div>
  );
}

