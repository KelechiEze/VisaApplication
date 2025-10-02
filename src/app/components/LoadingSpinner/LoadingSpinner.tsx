import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="spinner-overlay">
      <div className="spinner-container">
        <div className="spinner-ring">
          <div className="spinner-inner"></div>
        </div>
        <p className="spinner-text">Processing Your Application...</p>
        <p className="spinner-subtext">Please wait while we prepare your form</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
