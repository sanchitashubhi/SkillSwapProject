import { useState } from "react";
import API from "../services/api";

const Signup = () => {
  const [form, setForm] = useState({});

  const submitHandler = async (e) => {
    e.preventDefault();
    await API.post("/auth/signup", form);
    alert("Signup successful, login now");
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})} />
      <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})} />
      <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})} />
      <button>Signup</button>
    </form>
  );
};

export default Signup;