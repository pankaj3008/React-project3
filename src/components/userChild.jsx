import React from "react";

export function UserCard({name,email,city}){


  return(
    
    <>
      <div style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "16px",
          width: "250px",
          margin: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          backgroundColor: "#3c3c7b69",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          cursor: "pointer",
          textAlign: "left",
          flex: "0 0 auto",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.02)";
          e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        }}>
        <div style={{ fontSize: "1.25rem", fontWeight: "700", color: "#130558ff", marginBottom: "8px" }}>{name}</div>
        <div style={{ color: "#ffffffff", marginBottom: "4px" }}><strong style={{ color: "#030344ff"}}>Email: </strong>{email}</div>
        <div style={{ color: "#fffefeff"}}><strong style={{ color: "#030344ff"}}>City: </strong>{city}</div>
      </div>
    
    
    </>


  )
}