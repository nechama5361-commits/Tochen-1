import React from "react";
import AuthForm from "../js/AuthForm";
import { useAuth } from "../js/AuthProvider";
import "..CSS/LoginModal.css";

export default function LoginModal() {
  const { showLogin } = useAuth();

  if (!showLogin) return null;

  return (
    <div className="login-overlay">
      <div className="login-box">
        <AuthForm />
      </div>
    </div>
  );
}