const ReactNative = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="6.5"
      y="1.5"
      width="11"
      height="21"
      rx="2.5"
      stroke="currentColor"
      strokeWidth={1.5}
    />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" />
    <ellipse
      cx="12"
      cy="12"
      rx="4.6"
      ry="1.9"
      stroke="currentColor"
      strokeWidth={1.1}
    />
    <ellipse
      cx="12"
      cy="12"
      rx="4.6"
      ry="1.9"
      transform="rotate(60 12 12)"
      stroke="currentColor"
      strokeWidth={1.1}
    />
    <ellipse
      cx="12"
      cy="12"
      rx="4.6"
      ry="1.9"
      transform="rotate(120 12 12)"
      stroke="currentColor"
      strokeWidth={1.1}
    />
  </svg>
);
export default ReactNative;
