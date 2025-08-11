import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBriefcase,
  FaLinkedin,
  FaBuilding,
  FaInfoCircle,
} from "react-icons/fa";
import "./MultiStepForm.css";

const steps = [
  { label: "Personal Info" },
  { label: "Professional" },
  { label: "Review" },
];

const AnimatedCheckmark: React.FC = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 120 120"
    style={{ display: "block", margin: "0 auto" }}
  >
    <circle
      cx="60"
      cy="60"
      r="54"
      fill="none"
      stroke="#1976d2"
      strokeWidth="8"
      strokeDasharray="339.292"
      strokeDashoffset="0"
      style={{
        strokeDashoffset: 0,
        animation: "circle-appear 0.6s cubic-bezier(0.4,0,0.2,1) forwards",
      }}
    />
    <polyline
      points="40,65 55,80 85,50"
      fill="none"
      stroke="#1976d2"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="60"
      strokeDashoffset="60"
      style={{
        animation: "check-appear 0.4s 0.5s cubic-bezier(0.4,0,0.2,1) forwards",
      }}
    />
    <style>{`
      @keyframes circle-appear {
        from { stroke-dashoffset: 339.292; }
        to { stroke-dashoffset: 0; }
      }
      @keyframes check-appear {
        from { stroke-dashoffset: 60; }
        to { stroke-dashoffset: 0; }
      }
    `}</style>
  </svg>
);

const cardFields = [
  { label: "Name", icon: <FaUser />, key: "name" },
  { label: "Email", icon: <FaEnvelope />, key: "email" },
  { label: "Phone", icon: <FaPhone />, key: "phone" },
  { label: "Address", icon: <FaMapMarkerAlt />, key: "address" },
  { label: "Job Title", icon: <FaBriefcase />, key: "jobTitle" },
  { label: "Company", icon: <FaBuilding />, key: "company" },
  { label: "LinkedIn", icon: <FaLinkedin />, key: "linkedin", isLink: true },
  { label: "Bio", icon: <FaInfoCircle />, key: "bio" },
];

const MultiStepForm: React.FC = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    jobTitle: "",
    linkedin: "",
    company: "",
    bio: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="confirmation">
        <AnimatedCheckmark />
        <h2>Submitted Details</h2>
        <div className="submitted-cards">
          {cardFields.map((field) => (
            <div className="submitted-card" key={field.key}>
              <span className="icon">{field.icon}</span>
              <div className="card-content">
                <div className="card-label">{field.label}</div>
                {field.isLink ? (
                  <a
                    href={formData[field.key as keyof typeof formData]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {formData[field.key as keyof typeof formData]}
                  </a>
                ) : (
                  <div className="card-value">
                    {formData[field.key as keyof typeof formData]}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="modern-form-card">
      <div className="form-header">
        <h2>Book an appointment</h2>
        <div className="horizontal-stepper">
          {steps.map((s, idx) => (
            <div
              key={s.label}
              className={`h-step${idx === step ? " active" : ""}${
                idx < step ? " completed" : ""
              }`}
            >
              <span className="h-step-circle">{idx + 1}</span>
              <span className="h-step-label">{s.label}</span>
              {idx < steps.length - 1 && <span className="h-step-line" />}
            </div>
          ))}
        </div>
      </div>
      <form className="multistep-form" onSubmit={handleSubmit}>
        {step === 0 && (
          <div className="form-step">
            <label>
              Name*
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Jane Osborne"
              />
            </label>
            <label>
              Email*
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@email.com"
              />
            </label>
            <label>
              Phone*
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="123-456-7890"
              />
            </label>
            <label>
              Address*
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="City, Country"
              />
            </label>
            <div className="form-nav">
              <button type="button" className="next-btn" onClick={nextStep}>
                Next Step
              </button>
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="form-step">
            <label>
              Job Title*
              <input
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                required
                placeholder="e.g. Software Engineer"
              />
            </label>
            <label>
              Company*
              <input
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                placeholder="e.g. Google"
              />
            </label>
            <label>
              LinkedIn URL*
              <input
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                required
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </label>
            <label>
              Short Bio*
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                required
                placeholder="A short professional bio..."
                rows={3}
              />
            </label>
            <div className="form-nav">
              <button type="button" className="back-btn" onClick={prevStep}>
                Previous Step
              </button>
              <button type="button" className="next-btn" onClick={nextStep}>
                Next Step
              </button>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="form-step review-step">
            <h3>Review your info</h3>
            <div className="review-list">
              <p>
                <b>Name:</b> {formData.name}
              </p>
              <p>
                <b>Email:</b> {formData.email}
              </p>
              <p>
                <b>Phone:</b> {formData.phone}
              </p>
              <p>
                <b>Address:</b> {formData.address}
              </p>
              <p>
                <b>Job Title:</b> {formData.jobTitle}
              </p>
              <p>
                <strong>Company:</strong> {formData.company}
              </p>
              <p>
                <strong>LinkedIn:</strong>{" "}
                <a
                  href={formData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {formData.linkedin}
                </a>
              </p>
              <p>
                <b>Bio:</b> {formData.bio}
              </p>
            </div>
            <div className="form-nav">
              <button type="button" className="back-btn" onClick={prevStep}>
                Previous Step
              </button>
              <button type="submit" className="next-btn">
                Submit
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default MultiStepForm;
