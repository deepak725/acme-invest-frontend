import React from "react";

interface UserInitialsProps {
    name: string;
}

export const UserInitials: React.FC<UserInitialsProps> = ({ name }) => {
    // Function to extract initials from the name
    const getInitials = (fullName: string): string => {
        if (!fullName) return "";
        const names = fullName.split(" ");
        const initials = names.map((n) => n.charAt(0).toUpperCase());
        return initials.slice(0, 1).join(""); // Get the first two initials
    };

    return (
        <div style={{ height:"44px", width:"44px",  cursor: 'pointer',display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    backgroundColor: "#2851ce",
                    color: "#fff",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "1.5em",
                    fontWeight: "bold",
                    cursor: 'pointer'
                }}
            >
                {getInitials(name)}
            </div>
        </div>
    );
};
