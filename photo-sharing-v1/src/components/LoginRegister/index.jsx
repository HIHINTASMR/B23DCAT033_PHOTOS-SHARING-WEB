import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EMPTY_REG = {
  login_name: "", password: "", password2: "",
  first_name: "", last_name: "", location: "", description: "", occupation: "",
};

function LoginRegister({ setUser }) {
  const navigate = useNavigate();
  const [loginName, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [reg, setReg] = useState(EMPTY_REG);
  const set = (k) => (e) => setReg({ ...reg, [k]: e.target.value });
  const login = async () => {
  const r = await fetch("http://localhost:8081/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ login_name: loginName, password }),
  });
    if (!r.ok) { setMsg(await r.text()); return; }
    const u = await r.json();
    setUser(u);
    navigate(`/users/${u._id}`);
  };

  const register = async () => {
    if (reg.password !== reg.password2) { setMsg("Passwords do not match"); return; }
    const body = { ...reg };
    delete body.password2;
    const r = await fetch("http://localhost:8081/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });
    if (!r.ok) { setMsg(await r.text()); return; }
    setMsg("Registered! Now login.");
    setReg(EMPTY_REG);
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="login name" value={loginName} onChange={(e) => setLoginName(e.target.value)} />
      <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>

      <h2>Register</h2>
      <input placeholder="login name" value={reg.login_name} onChange={set("login_name")} />
      <input type="password" placeholder="password" value={reg.password} onChange={set("password")} />
      <input type="password" placeholder="confirm password" value={reg.password2} onChange={set("password2")} />
      <input placeholder="first name" value={reg.first_name} onChange={set("first_name")} />
      <input placeholder="last name" value={reg.last_name} onChange={set("last_name")} />
      <input placeholder="location" value={reg.location} onChange={set("location")} />
      <input placeholder="description" value={reg.description} onChange={set("description")} />
      <input placeholder="occupation" value={reg.occupation} onChange={set("occupation")} />
      <button onClick={register}>Register Me</button>

      <p>{msg}</p>
    </div>
  );
}

export default LoginRegister;