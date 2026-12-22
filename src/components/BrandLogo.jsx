export default function BrandLogo({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Clean background-free controller silhouette */}
      <path
        d="M12.5 13.5h15c4.2 0 7.5 3.1 8.1 7.3l.7 4.8c.4 2.8-1.8 5.2-4.5 5.2-1.7 0-3.2-.9-4.1-2.3l-1.4-2.2c-.5-.8-1.4-1.3-2.4-1.3h-7.8c-1 0-1.9.5-2.4 1.3l-1.4 2.2c-.9 1.4-2.4 2.3-4.1 2.3-2.7 0-4.9-2.4-4.5-5.2l.7-4.8c.6-4.2 3.9-7.3 8.1-7.3Z"
        stroke="#F4F4F5"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left D-pad */}
      <path
        d="M13 17.6v4.8M10.6 20h4.8"
        stroke="#A1A1AA"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Right action buttons (harmonious lime + cool violet accent) */}
      <circle cx="27.5" cy="18.5" r="1.45" fill="#C6FF00" />
      <circle cx="24.8" cy="21.2" r="1.45" fill="#A78BFA" />
      {/* Subtle play spark above center */}
      <path
        d="M18.2 8.2 21.8 10.3 18.2 12.4V8.2Z"
        fill="#C6FF00"
      />
    </svg>
  );
}
