import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    const url = isLogin
      ? "http://localhost:5000/login"
      : "http://localhost:5000/register";

    const res = await fetch(url, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (isLogin) {
      if (data.success && data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));

        toast.success("Login successful 🎉");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        toast.error("Invalid login");
      }
    } else {
      toast.success("Registered successfully 🎉");
      setIsLogin(true);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            className="link"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? " Sign up now" : " Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;