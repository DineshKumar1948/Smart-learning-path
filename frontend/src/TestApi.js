import React, { useEffect, useState } from "react";
import axios from "axios";

function TestApi() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("/api/test")
      .then(res => setMessage(res.data.message))
      .catch(err => setMessage("Error connecting to backend"));
  }, []);

  return (
    <div>
      <h2>Backend Test</h2>
      <p>{message}</p>
    </div>
  );
}

export default TestApi;
