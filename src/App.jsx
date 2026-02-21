import React from "react";  
import MarksProvider from "./MarksContext.jsx";
import AddMarks from "./AddMarks.jsx";
import MarksList from "./MarksList.jsx";
import "./index.css";
import "./App.css";

export default function App() {
  return (
    <MarksProvider>
      <div className="app-container">
        <h1>Welcome to KL University Marks Portal</h1>
        <AddMarks />
        <hr />
        <MarksList />
      </div>
    </MarksProvider>
  )
}
