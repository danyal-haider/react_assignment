import React from "react";
import StudentCard from "./components/StudentCard";
import Button from "./components/Button";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>🎓 Student Info App</h1>

      {/* Student Info using props */}
      <StudentCard name="Danyal Haider" age={22} grade="A" />
      <StudentCard name="Ahsan Ali" age={21} grade="B+" />
      <StudentCard name="Adan" age={19} grade="A-" />

      {/* Buttons with props */}
      <Button text="View Profile" color="blue" />
      <Button text="Edit Details" color="green" />
      <Button text="Delete Student" color="red" />

      {/* Cards with props */}
      <Card title="The legend of maula jatt" description="Watch this weekend." />
      <Card title="witcher 3" description="Best game ever made." />
      <Card title="join IEC" description="Become a front end developer" />
    </div>
  );
}

export default App;
