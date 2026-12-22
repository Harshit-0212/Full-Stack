import { useState } from "react";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handlelogin(e) {
    e.preventDefault();

    if (name === "" || email === "" || password === "") {
      alert("Please fill all fields.");
      return;
    }

    alert(`Welcome ${name}!`);
  }

  return (
    <>
      <form onSubmit={handlelogin} className="rounded border-3 m-5 p-5 w-1/4">
      <p className="font-bold text-blue-600 text-center text-3xl">Login Page</p>
        <input
          type="text"
          name="name"
          value={name}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          value={password}
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />
/
        <br /><br />

        <button type="submit" className="border p-3 m-5 ">Login</button>
      </form>
    </>
  );
};

export default Login;