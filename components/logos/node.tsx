const Node = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
    <path
      d="M9 14.5C9 15.6 10.1 16.5 12 16.5C13.9 16.5 15 15.8 15 14.7C15 13.5 13.7 13.3 12 13.1C10.3 12.9 9 12.6 9 11.4C9 10.3 10.1 9.5 12 9.5C13.4 9.5 14.4 9.9 14.8 10.7"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </svg>
);
export default Node;
