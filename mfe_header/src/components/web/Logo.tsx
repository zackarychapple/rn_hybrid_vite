import './Logo.css';

export default function Logo() {
  return (
    <div className="logo">
      <svg width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="16" fill="#0066cc" />
        <text x="16" y="22" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
          MF
        </text>
      </svg>
    </div>
  );
}
