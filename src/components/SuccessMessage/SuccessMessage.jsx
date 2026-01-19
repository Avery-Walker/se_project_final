import "./SuccessMessage.css";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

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

export default SuccessMessage;
