const ItWebDream = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* code brackets — theme foreground, flips light/dark automatically */}
    <g className="text-foreground">
      <path
        d="M9 4L2.5 12L9 20"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 4L21.5 12L15 20"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    {/* launch arrow — brand accent, same in both modes */}
    <path
      className="text-brand"
      d="M10.25 15.5L14.25 9.5M11.25 9.5H14.25V12.5"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default ItWebDream;
