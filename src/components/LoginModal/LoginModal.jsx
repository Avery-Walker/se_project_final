import { useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { validateLoginForm } from "../../utils/validation";
import PropTypes from "prop-types";

function LoginModal({ isOpen, onClose, onLoginSuccess, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const formErrors = validateLoginForm(email, password);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      if (email === "example@test.com" && password === "password") {
        onLoginSuccess();
        resetForm();
        onClose();
      } else {
        setErrors({ server: "Invalid email or password" });
      }
      setIsLoading(false);
    }, 600);
  };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <ModalWithForm isOpen={isOpen} title="Sign in" onClose={handleClose}>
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

        {errors.server && <div className="modal__error">{errors.server}</div>}

        <button className="modal__button" type="submit" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </button>

        <div className="modal__footer">
          or{" "}
          <button
            type="button"
            className="modal__link"
            onClick={onSwitchToSignup}
            disabled={isLoading}
          >
            Sign up
          </button>
        </div>
      </form>
    </ModalWithForm>
  );
}

LoginModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onLoginSuccess: PropTypes.func.isRequired,
  onSwitchToSignup: PropTypes.func.isRequired,
};

export default LoginModal;
