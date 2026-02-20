import { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get("/users/profile").then(res => setProfile(res.data));
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {profile && <p>Welcome {profile.name}</p>}
    </div>
  );
};

export default Dashboard;