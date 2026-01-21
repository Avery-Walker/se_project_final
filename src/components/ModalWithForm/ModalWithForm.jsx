import "./ModalWithForm.css";
import { useEffect } from "react";
import PropTypes from "prop-types";

function ModalWithForm({
  isOpen,
  title,
  onClose,
  children,
  buttonText = "Submit",
  isLoading = false,
}) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal">
        <button className="modal__close" onClick={onClose} type="button">
          ✕
        </button>
        <h2 className="modal__title">{title}</h2>
        <form className="modal__content">{children}</form>
      </div>
    </div>
  );
}

ModalWithForm.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  buttonText: PropTypes.string,
  isLoading: PropTypes.bool,
};

export default ModalWithForm;
