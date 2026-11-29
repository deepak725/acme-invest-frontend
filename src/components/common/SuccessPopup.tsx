import React from 'react';

interface SuccessPopupProps {
  heading?: string;
  message?: string;
  onClose?: () => void;
  timeElapsed?: string;
}

const SuccessPopup: React.FC<SuccessPopupProps> = ({
  heading = 'Success Heading',
  message = 'Lorem ipsum dolor sit amet consectetur. A elit vulputate dolor massa mi elit sed sit dui. Lorem ipsum dolor sit amet consectetur.',
  onClose,
  timeElapsed = '1 Week'
}) => {
  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content p-4">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="fs-4 fw-semibold mb-0">{heading}</h2>
            <span className="badge bg-primary-subtle text-primary">
              {timeElapsed}
            </span>
          </div>
          
          <div className="text-center my-5">
            <div className="bg-light d-inline-block p-4 rounded-circle">
              <i className="bi bi-check-circle text-primary" style={{ fontSize: '4rem' }}></i>
            </div>
          </div>
          
          <p className="text-center text-muted mb-4">
            {message}
          </p>
          
          <button
            onClick={onClose}
            className="btn btn-primary w-100 py-2"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPopup;