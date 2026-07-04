import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Your register logic here

    navigate("/login");
  };

  return (
    <main>
      <div className="form">
        <h1>Register</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" />
          </div>

          <button className="button primary-button">Register</button>
        </form>

        <p>
          Already have an Account? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
