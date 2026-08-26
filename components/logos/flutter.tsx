const Flutter = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.5 2.5L4 12L7.5 15.5L17 6H13.5V2.5Z"
      fill="currentColor"
    />
    <path
      d="M10.5 15.5L13.5 18.5L21.5 10.5H14.5L10.5 15.5Z"
      fill="currentColor"
      fillOpacity="0.55"
    />
    <path
      d="M10.5 15.5L14.3 19.3C14.9 19.9 14.9 20.9 14.3 21.5C13.7 22.1 12.7 22.1 12.1 21.5L7.5 17"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinejoin="round"
    />
  </svg>
);
export default Flutter;
