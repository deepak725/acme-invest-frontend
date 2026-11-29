import React from "react";

interface RecentNotesProps {
  notes: string[];
  loading: boolean;
}

const RecentNotes: React.FC<RecentNotesProps> = ({ notes, loading }) => {
  return (
    <div className="recent-notes">
      <h5 className="mb-4 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "clamp(1rem, 1.25vw, 1.25rem)" }}>
        Recent Notes Highlight
      </h5>

      {!loading && (!notes || notes.length === 0) ? (
        <div className="d-flex justify-content-center align-items-center text-center" style={{ minHeight: "150px" }}>
          <p className="text-muted">No notes available to display.</p>
        </div>
      ) : (
        <div
          className="insights-content d-flex flex-column gap-3"
          style={{
            maxHeight: "400px",
            overflowX: "hidden",
            paddingRight: "10px",
          }}
        >
          {notes.map((note, index) => (
            <div key={index} className="d-flex align-items-start gap-2">
              <i className="bi bi-chevron-right text-primary" style={{ flexShrink: 0 }}></i>
              <p className="mb-0">{note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentNotes;
