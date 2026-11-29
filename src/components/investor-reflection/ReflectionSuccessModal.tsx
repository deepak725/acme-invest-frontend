import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

interface ReflectionSuccessModalProps {
  show: boolean;
  handleClose: () => void;
}
interface ReflectionSuccessModalProps {
  show: boolean;
  handleClose: () => void;
}
const ReflectionSuccessModal: React.FC<ReflectionSuccessModalProps> = ({ show, handleClose }) => {
  const [duration, setDuration] = useState("1 Week");
  const streakCount = 7;

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header className="pb-3">
        <div className="d-flex align-items-center justify-content-between w-100">
          <h5 className="fw-bold m-0">Reflection Complete!</h5>
          <div className="d-flex align-items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none" style={{ marginTop: "-2px" }}>
              <circle cx="15" cy="15" r="14.5" stroke="#2851CE" stroke-dasharray="2 2" />
              <text x="15" y="19" textAnchor="middle" fill="#2851CE" fontSize="14" fontWeight="500">
                {streakCount}
              </text>
            </svg>
            <Form.Select
              size="sm"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              style={{ width: "auto", border: "none", color: "#2851CE" }}
            >
              <option>1 Week</option>
              <option>2 Weeks</option>
              <option>1 Month</option>
              <option>3 Months</option>
            </Form.Select>
          </div>
        </div>
      </Modal.Header>
      <Modal.Body className="p-4">
        <div className="text-center mt-0">
          <div className="mx-auto" style={{ width: "120px", height: "120px", backgroundColor: "#e0e0e0", borderRadius: "8px" }} />
          <h2 className="fs-4 mb-4 mt-4" style={{ color: "#2851CE" }}>
            Reflection Complete!
          </h2>
          <p className="fw-bold fs-6 mb-4">Impressive dedication!</p>
          <div
            className="p-4 mb-4"
            style={{
              background: "linear-gradient(111deg, rgba(155, 180, 255, 0.70) 0%, rgba(255, 245, 215, 0.70) 100%)",
              borderRadius: "0.75rem",
            }}
          >
            <h6 className="fs-6 mb-3" style={{ color: "#2851CE" }}>
              "Managing Emotions in Volatile Markets"
            </h6>
            <p className="mb-0 fs-6">Learn techniques to stay calm and make rational decisions during market turbulence.</p>
          </div>
          <div className="mb-4">
            <h6 className="fs-6">Quick Tip</h6>
            <p className="mb-0 fs-6">"Remember, short-term volatility is normal in healthy markets."</p>
          </div>
          <Button variant="primary" className="px-5" onClick={handleClose} style={{ boxShadow: "0px 5px 30px 0px rgba(40, 81, 206, 0.30)" }}>
            Back to Dashboard
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ReflectionSuccessModal;
