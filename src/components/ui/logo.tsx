import Link from "next/link";

function YalooLogoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="130"
      height="40"
      viewBox="0 0 130 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Yaloo logo"
      {...props}
    >
      <text
        x="28"
        y="32"
        fontFamily="'PT Sans', sans-serif"
        fontSize="30"
        fontWeight="bold"
        fill="currentColor"
        className="text-foreground"
      >
        aloo
      </text>
      <path
        d="M2.1,14.1c0,0,3.3-3.6,7.3-3.6s7.3,3.6,7.3,3.6s-3.3,3.6-7.3,3.6S2.1,14.1,2.1,14.1z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M17,14.1c0,0,3.3-3.6,7.3-3.6s7.3,3.6,7.3,3.6s-3.3,3.6-7.3,3.6S17,14.1,17,14.1z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M8.2,20.8C6,20,4,19.3,2.1,18.5c0,0,3.3,3.6,7.3,3.6s7.3-3.6,7.3-3.6C15.4,19.3,13.1,20.1,8.2,20.8z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M23.1,20.8c-2.2-0.8-4.2-1.5-6.1-2.3c0,0,3.3,3.6,7.3,3.6s7.3-3.6,7.3-3.6C30.3,19.3,28,20.1,23.1,20.8z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M12.9,9.4C12.4,8,11.7,6.8,11,5.8c0.6,1.4,1,2.8,1.2,4.3C12.4,9.9,12.7,9.7,12.9,9.4z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M48.1,21.5c-0.1-2.1-0.1-4.2-0.2-6.3c-2,0-4.1-0.1-6.1-0.2c-0.1,2.1-0.1,4.2,0,6.3c-0.8-0.1-1.6-0.1-2.4-0.1
        c-0.1,2.1,0,4.2,0.2,6.3c2,0,4,0.1,6,0.2c0.1-2.1,0.1-4.2,0-6.3c0.8,0.1,1.6,0.1,2.4,0.1c0.1-2.1,0-4.2-0.2-6.3
        C49.7,21.5,48.9,21.5,48.1,21.5z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M45.5,15.5c-1-2.8-2.6-5.4-4.7-7.6c1.1,1,2,2.3,2.7,3.6c-1.3-0.2-2.6-0.2-3.9-0.2c-0.7,2.8-0.7,5.6,0,8.4
        c1.3,0,2.6-0.1,3.9-0.2c-0.6,1.3-1.5,2.5-2.6,3.5c2.1-2.2,3.7-4.8,4.7-7.6C45.5,15.5,45.5,15.5,45.5,15.5z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M42.3,21.6c-2.8-0.7-5.6-0.7-8.4,0c-2.8,0.7,0.8,2.7,4.2,2.7S45.1,22.3,42.3,21.6z"
        fill="currentColor"
        className="text-primary"
      />
      <path
        d="M51.6,14c-1.7-2.3-3.8-4.3-6.2-5.8c1,1.3,1.8,2.8,2.3,4.3c-2.1-0.3-4.2-0.3-6.3,0c-1.7-2.3-0.5-4.5,2.1-5.9
        c2.6-1.4,5.8-0.8,7.9,1C52.2,9.1,53,11.5,51.6,14z"
        fill="currentColor"
        className="text-primary"
      />
      <rect x="52" y="9" width="3" height="25" fill="currentColor" className="text-primary" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label="Yaloo homepage"
    >
      <YalooLogoIcon className="h-10 w-auto" />
    </Link>
  );
}