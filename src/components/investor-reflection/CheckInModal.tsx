import React from "react";
import { Modal, Button } from "react-bootstrap";
import moodCheckInImage from "../../../public/images/mood-check-in.jpeg";

interface CheckInModalProps {
  show: boolean;
  handleClose: () => void;
  handleCheckIn: () => void;
}

const CheckInModal: React.FC<CheckInModalProps> = ({ show, handleClose, handleCheckIn }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header className="pb-3">
        <div className="d-flex align-items-center justify-content-between w-100">
          <h5 className="fw-bold m-0">Market Mindset Tool</h5>
          <span
            style={{"cursor":'pointer'}}
            className="btn-close"
            aria-label="Close"
            onClick={handleClose}
          />
        </div>
      </Modal.Header>
      <Modal.Body className="p-0">
        {/* Mood check-in image - full width */}
        <img src={moodCheckInImage} alt="Market mood check-in" className="w-100" />

        {/* Added descriptive text */}
        <div className="text-center px-4 pt-3 pb-3">
          <p className="text-muted mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.5" }}>
            Staying aware of your mood leads to better investing decisions. It only takes a moment.
          </p>
        </div>

        <div className="text-center pb-4">
          <Button
            variant="primary"
            className="px-5 py-2"
            onClick={handleCheckIn}
            style={{
              boxShadow: "0px 5px 30px 0px rgba(40, 81, 206, 0.30)",
              backgroundColor: "#3355e0",
              borderColor: "#3355e0",
              borderRadius: "8px",
              minWidth: "200px",
            }}
          >
            Check In Now
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CheckInModal;
