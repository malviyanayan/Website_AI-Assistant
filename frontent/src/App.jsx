import React from "react";
import ml from "./assets/ml.png";
import ChatBot from "./components/ChatBot";

function App() {
  return (
    <>
      {/* Main Page */}
      <div className="container-fluid bg-dark text-light min-vh-100 d-flex align-items-center">
        <div className="container">
          <h1 className="fw-bold display-5">BharatDev Solutions</h1>
          <p className="text-secondary mt-3 col-md-6">
            We build modern AI-powered solutions for developers and businesses.
            Simple, fast, and scalable technology for the future.
          </p>
        </div>
      </div>

      {/* AI Chat Floating Button */}
      <button
        className="btn btn-light rounded-circle position-fixed bottom-0 end-0 m-4 shadow d-flex p-2"
        data-bs-toggle="offcanvas"
        data-bs-target="#aiChatCanvas"
        style={{ width: "60px", height: "60px" }}
      >
        <img className="m-1" src={ml} alt="AI Chat" />
      </button>

      {/* Chatbot Component */}
      <ChatBot />
    </>
  );
}

export default App;
