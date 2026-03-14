import { useApp } from '../context/AppContext';
import '../styles/Toast.css';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className={`toast toast--${toast.type}`} key={toast.id}>
      <span className="toast-icon">{toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'ℹ'}</span>
      {toast.message}
    </div>
  );
}
