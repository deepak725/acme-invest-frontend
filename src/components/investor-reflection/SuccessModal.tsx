import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import logo from "../../../public/images/education-library/knowledge.png";
import { NavLink } from "react-router-dom";
interface SuccessModalProps {
  show: boolean;
  handleClose: () => void;
  educationTitle: string;
  minuteRead: number;
  imgUrl: string;
  contentUrl: string;
}
const SuccessModal: React.FC<SuccessModalProps> = ({ show, handleClose, educationTitle, minuteRead, imgUrl, contentUrl }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header className="pb-3">
        <div className="d-flex align-items-center justify-content-between w-100">
          <h5 className="fw-bold m-0">Check-in Complete!</h5>
        </div>
      </Modal.Header>
      <Modal.Body className="p-4">
        <div className="text-center mt-0">
          {/* Placeholder image */}
          <img width="120px" height="120px" src={logo} alt="logo" />
          {/* Description */}
          <p className="text-muted mt-3" style={{ fontSize: "0.90rem", fontWeight: 400 }}>
            Learn techniques to stay calm and make rational decisions during market turbulence.
          </p>
          <p className="fw-bold text-primary " style={{ fontSize: "0.90rem", fontWeight: 700 }}>
            "Remember, short-term volatility is normal in healthy markets."
          </p>

          {/* Education card */}
          <div className="px-0 px-md-5">
            <div className="border rounded-4 mb-2 p-3">
              <div className="d-flex align-items-center mb-3">
                <img
                  src={imgUrl}
                  className="rounded-3 me-3"
                  style={{
                    width: "70px",
                    height: "70px",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "8px",
                  }}
                />

                <div className="ms-auto">
                  <div className="rounded-pill px-3 py-1 d-inline-flex align-items-center" style={{ backgroundColor: "rgba(255, 208, 62, 0.2)" }}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-clock me-2"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                      <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
                    </svg>
                    <span>{minuteRead} Min. Read</span>
                  </div>
                </div>
              </div>

              <h5 className="fw-bold mb-2 text-start">{educationTitle.length > 30 ? educationTitle.substring(0, 30) + "..." : educationTitle}</h5>

              <div className="text-start">
                <NavLink to={contentUrl} className="text-decoration-none d-flex align-items-center fw-medium" style={{ color: "#2851CE" }}>
                  Read More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="#2851CE"
                    className="bi bi-arrow-right ms-2"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                    />
                  </svg>
                </NavLink>
              </div>
            </div>
          </div>

          <Button variant="primary" className="px-5 mt-3" onClick={handleClose} style={{ boxShadow: "0px 5px 30px 0px rgba(40, 81, 206, 0.30)" }}>
            Back to Dashboard
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default SuccessModal;
