const Toast = ({ toast }) => {
  if (!toast) return null;
  return (
    <div className={`toast toast-${toast.type} fade-in`}>
      <span>{toast.type === 'success' ? '✓' : '✕'}</span>
      <p>{toast.message}</p>
    </div>
  );
};

export default Toast;
