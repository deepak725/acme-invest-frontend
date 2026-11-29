import React, {  } from "react";
import { Modal, Button } from "react-bootstrap";

interface SuccessModalProps {
  show: boolean;
  handleClose: () => void;
}
interface SuccessModalProps {
  show: boolean;
  handleClose: () => void;
}
const SuccessModal: React.FC<SuccessModalProps> = ({ show, handleClose }) => {

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header className="pb-3">
        <div className="d-flex align-items-center justify-content-between w-100">
          <h5 className="fw-bold m-0">Success Heading</h5>
        </div>
      </Modal.Header>
      <Modal.Body className="p-4">
        <div className="text-center mt-0">
          <div className="mx-auto" style={{ width: "120px", height: "120px", backgroundColor: "#e0e0e0", borderRadius: "8px" }} />
          <p className="text-muted mt-3" style={{ fontSize: "1rem", fontWeight: 400 }}>
          Learn techniques to stay calm and make 
          rational decisions during market turbulence.
          </p>
          <p className="fw-bold text-primary my-4" style={{ fontSize: "1rem", fontWeight: 700 }}>
          "Remember, short-term volatility is 
          normal in healthy markets."
          </p>
          <Button variant="primary" className="px-5" onClick={handleClose} style={{ boxShadow: "0px 5px 30px 0px rgba(40, 81, 206, 0.30)" }}>
            Back to Dashboard
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default SuccessModal;
