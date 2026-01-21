import "./SuccessMessage.css";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import PropTypes from "prop-types";

function SuccessMessage({ isOpen, onClose, onSignInClick }) {
  return (
    <ModalWithForm isOpen={isOpen} title="" onClose={onClose}>
      <div className="success-message">
        <h2 className="success-message__title">
          Registration successfully completed!
        </h2>
        <button
          className="success-message__link"
          onClick={onSignInClick}
          type="button"
        >
          Sign in
        </button>
      </div>
    </ModalWithForm>
  );
}

SuccessMessage.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSignInClick: PropTypes.func.isRequired,
};

export default SuccessMessage;
