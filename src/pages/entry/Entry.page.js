import React, { useState } from "react";
import { Container } from "react-bootstrap";
import { LoginForm } from "../../components/login/Login.comp";
import "./entry.style.css";
import { ResetPassword } from "../../components/password-reset/passwordReset.comp";

export const Entry = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [frmLoad, setFrmLoad] = useState("reset");

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case "email":
        setEmail(value);
        break;

      case "password":
        setPassword(value);
        break;

      default:
        break;
    }
  };

  // ✅ Login form submit
  const handleOnSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password!");
      return;
    }

    console.log("Login submitted:", { email, password });
  };

  // ✅ Reset form submit
  const handleOnResetSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter the email!");
      return;
    }
    console.log("Password reset requested for:", email);
  };

  const formSwitcher = (frmType) => {
    setFrmLoad(frmType);
  };

  return (
    <div className="entry-page bg-info d-flex justify-content-center align-items-center vh-100">
      <Container
        className="p-4 bg-light rounded shadow"
        style={{ width: "400px", height: "auto", minHeight: "400px" }}
      >
        {frmLoad === "login" && (
         <LoginForm
  handleOnChange={handleOnChange}
  handleOnSubmit={handleOnSubmit}
  formSwitcher={formSwitcher}
  email={email}
  password={password}
/>

        )}

        {frmLoad === "reset" && (  /* ✅ fixed */
         <ResetPassword
     handleOnChange={handleOnChange}
      handleOnSubmit={handleOnResetSubmit}
     formSwitcher={formSwitcher}
     email={email}
/>

        )}
      </Container>
    </div>
  );
};
