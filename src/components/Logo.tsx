export const Logo = ({ size = 34, iconSize = 19 }: { size?: number; iconSize?: number }) => (
  <span
    className="grid place-items-center rounded-[9px] bg-gradient-to-br from-tf-accent to-tf-accent-lo glow-accent shrink-0"
    style={{ width: size, height: size }}
  >
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 24 24"
      className="fill-none stroke-tf-bg"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="6" />
      <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
      <path d="M7 6h1v4" />
      <path d="m16.71 13.88.7.71-2.82 2.82" />
    </svg>
  </span>
)
