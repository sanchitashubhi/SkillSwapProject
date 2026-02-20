import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({});

  const submitHandler = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/login", form);
    login(res.data);
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})} />
      <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})} />
      <button>Login</button>
    </form>
  );
};

export default Login;