const LoadingSpinner = ({ fullScreen = false, size = 'md' }) => {
  const sizes = { sm: 24, md: 40, lg: 56 };
  const dim = sizes[size] || 40;

  const spinner = (
    <div
      className="spinner"
      style={{ width: dim, height: dim }}
      role="status"
      aria-label="Loading"
    />
  );

  if (fullScreen) {
    return (
      <div className="loading-fullscreen">
        {spinner}
        <p>Loading...</p>
      </div>
    );
  }
  return <div className="loading-inline">{spinner}</div>;
};

export default LoadingSpinner;
