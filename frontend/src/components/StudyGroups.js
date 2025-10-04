import React, { useEffect, useState } from "react";
import API from "../api/api";

const StudyGroups = () => {
  const [groups, setGroups] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    const res = await API.get("/study-groups");
    setGroups(res.data);
  };

  const createGroup = async () => {
    const token = localStorage.getItem("token");
    await API.post("/study-groups", { name }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setName("");
    fetchGroups();
  };

  return (
    <div>
      <h2>Study Groups</h2>
      <input type="text" placeholder="Group Name" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={createGroup}>Create</button>
      <ul>
        {groups.map(group => <li key={group.id}>{group.name}</li>)}
      </ul>
    </div>
  );
};

export default StudyGroups;
