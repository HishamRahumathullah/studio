import Link from "next/link";

const YalooLogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <circle cx="12" cy="12" r="12" fill="#3B82F6" />
    <path
      d="M12 5C10.3333 7.5 8.5 9.5 8 12C8.5 14.5 10.3333 16.5 12 19C13.6667 16.5 15.5 14.5 16 12C15.5 9.5 13.6667 7.5 12 5Z"
      fill="white"
    />
    <path
      d="M8.5 15C9.16667 14.3333 10 13.5 10 12.5C10 11.5 9.16667 10.6667 8.5 10"
      stroke="#3B82F6"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 15C14.8333 14.3333 14 13.5 14 12.5C14 11.5 14.8333 10.6667 15.5 10"
      stroke="#3B82F6"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label="Yaloo homepage"
    >
      <YalooLogoIcon className="h-10 w-auto" />
      <span className="text-2xl font-bold tracking-tight text-foreground font-headline">
        Yaloo
      </span>
    </Link>
  );
}
