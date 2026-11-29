import React, { useState } from 'react';
import { Card, OverlayTrigger, Popover } from "react-bootstrap";
import { NudgeMessage } from '../../pages/Dashboard';

interface ReminderCardProps {
  text: string;
  sentiment:'comfortable'|'uncomfortable'|'neutral'
  }

interface ReminderProps {
  loading?: boolean;
  title?: string;
  description?: string;
  infoText?: string;
  cards: NudgeMessage[];
  onCancel:()=>void
}

const Reminder: React.FC<ReminderProps> = ({ 
  loading = false, 
  title = "Gentle Nudges",
  description = "Subtle guidance to keep you calm and in control when it matters most.",
  infoText = "Calm, timely prompts to help you stay balanced, avoid emotional reactions, and make mindful decisions—especially when the market gets noisy.",
  cards,
  onCancel
}) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  // Define reminder info popover
  const reminderInfoPopover = (
    <Popover id="reminder-info-popover" className="shadow-sm" style={{ border: "1px solid rgba(0,0,0,.2)" }}>
      <Popover.Body className="p-3">
        {/* <h5 className="mb-3 fw-bold" style={{ color: "rgba(13, 15, 23, 0.80)" }}>
          Reminder Notes
        </h5> */}
        <p className="mb-0" style={{ color: "rgba(13, 15, 23, 0.80)" }}>{infoText}</p>
      </Popover.Body>
    </Popover>
  );

  const noData = !loading && (!cards || cards.length === 0);

  return (
    <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
              {title}
              <OverlayTrigger trigger={["hover", "focus"]} placement="auto" overlay={reminderInfoPopover}>
                <i
                  className="ms-2 bi bi-info-circle text-muted"
                  style={{ color: "rgba(13, 15, 23, 0.8)", fontSize: "clamp(0.8rem, 1vw, 1rem)", cursor: "pointer" }}
                ></i>
              </OverlayTrigger>
            </h5>
            <p
              className="text-muted mb-0"
              style={{
                color: "rgba(13, 15, 23, 0.80)",
                fontWeight: "400",
                fontSize: "0.9rem",
              }}
            >
              {description}
            </p>
          </div>
          <button 
            type="button" 
            className="btn-close" 
            aria-label="Close"
            onClick={() => {setVisible(false),onCancel()}}
            style={{ 
              padding: "0.5rem",
              color: "inherit",
              backgroundColor: "transparent",
              border: "none",
              borderRadius: 0,
              fontWeight: "normal"
            }}
          />
        </div>
        
        {noData ? (
          <div className="d-flex justify-content-center align-items-center py-4">
            <p className="text-muted">No reminders available to display.</p>
          </div>
        ) : (
          <>
            {cards.map((card, index) => (
              <div 
                key={index}
                className="p-3 mb-2" 
                style={{ 
                  background: card.messageSentiment === 'comfortable' ? 'linear-gradient(90deg, #CDFFDE 0%, #D4DEFF 100%)' : 
                  card.messageSentiment === 'neutral' ? 'linear-gradient(90deg, #FFEABC 0%, #FBFFB8 100%)' : 
                             'linear-gradient(90deg, #FFCDC2 0%, #FFC2E3 100%)',
                  marginBottom: index === cards.length - 1 ? 0 : '0.75rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(13, 15, 23, 0.20)'
                }}
              >
                <p className="mb-0" style={{ color: "rgba(13, 15, 23, 0.80)" }}>{card.message}</p>
              </div>
            ))}
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default Reminder;