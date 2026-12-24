import React from "react";
import Login from "./pages/login";
import Header from "./components/Header";
import Register from "./pages/register";

import { BrowserRouter, Router, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Router>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Router>
      </BrowserRouter>
    </>
  );
};

export default App;
