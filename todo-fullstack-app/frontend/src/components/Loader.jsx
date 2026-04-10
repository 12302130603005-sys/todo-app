const Loader = ({ text = 'Loading...', fullScreen = false }) => {
  return (
    <div className={fullScreen ? 'loader-wrapper fullscreen' : 'loader-wrapper'}>
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
};

export default Loader;
