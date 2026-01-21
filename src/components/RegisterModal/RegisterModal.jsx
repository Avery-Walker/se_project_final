import { useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { validateSignupForm } from "../../utils/validation";
import PropTypes from "prop-types";

function RegisterModal({ isOpen, onClose, onSignupSuccess, onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const formErrors = validateSignupForm(email, password, username);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // In a real app, check if email already exists
      if (email === "example@test.com") {
        setErrors({ email: "This email is not available" });
      } else {
        onSignupSuccess();
        resetForm();
        onClose();
      }
      setIsLoading(false);
    }, 600);
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setUsername("");
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <ModalWithForm isOpen={isOpen} title="Sign up" onClose={handleClose}>
      <form className="modal__form" onSubmit={handleSubmit}>
        <div className="modal__field-group">
          <label className="modal__label">Email</label>
          <input
            className="modal__input"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
          {errors.email && <div className="modal__error">{errors.email}</div>}
        </div>

        <div className="modal__field-group">
          <label className="modal__label">Password</label>
          <input
            className="modal__input"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
          />
          {errors.password && (
            <div className="modal__error">{errors.password}</div>
          )}
        </div>

        <div className="modal__field-group">
          <label className="modal__label">Username</label>
          <input
            className="modal__input"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
          />
          {errors.username && (
            <div className="modal__error">{errors.username}</div>
          )}
        </div>

        <button className="modal__button" type="submit" disabled={isLoading}>
          {isLoading ? "Signing up..." : "Sign up"}
        </button>

        <div className="modal__footer">
          or{" "}
          <button
            type="button"
            className="modal__link"
            onClick={onSwitchToLogin}
            disabled={isLoading}
          >
            Sign in
          </button>
        </div>
      </form>
    </ModalWithForm>
  );
}

RegisterModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSignupSuccess: PropTypes.func.isRequired,
  onSwitchToLogin: PropTypes.func.isRequired,
};

export default RegisterModal;
