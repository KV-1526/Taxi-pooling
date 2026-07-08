export default function Toast({ message, type, visible }) {
  if (!message) return null;

  return (
    <div className={`toast${visible ? ' show' : ''}${type ? ` ${type}` : ''}`}>
      {message}
    </div>
  );
}
