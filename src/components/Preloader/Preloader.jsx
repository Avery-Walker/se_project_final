import "./Preloader.css";

function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader__spinner"></div>
      <p className="preloader__text">Searching for articles...</p>
    </div>
  );
}

export default Preloader;
