import { cn } from "@/lib/utils";

export function QrCode(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 25 25"
      shapeRendering="crispEdges"
      aria-label="QR Code"
      {...props}
    >
      <path
        fill="#000"
        d="M0 0h7v7H0V0zm1 1v5h5V1H1zM0 18h7v7H0v-7zm1 1v5h5v-5H1zM18 0h7v7h-7V0zm1 1v5h5V1h-5z"
      />
      <path
        fill="#000"
        d="M3 3h1v1H3V3zm22 0h-1v1h1V3zM3 21h1v1H3v-1zm10-10h1v1h-1v-1zm-2 2h1v1h-1v-1zm-2-6h1v1H9V7zm-2 4h1v1H7v-1zm-2-2h1v1H5V9zm-2-2h1v1H3V7zm10 2h1v1h-1V9zm2 0h1v1h-1V9zm-4-2h1v1h-1V7zm8 2h1v1h-1V9zm2 0h1v1h-1V9zm-2-2h1v1h-1V7zm-2 0h1v1h-1V7zm-2-2h1v1h-1V5zm-2 18h1v1h-1v-1zm2 0h1v1h-1v-1zM9 21h1v1H9v-1zm6 0h1v1h-1v-1zm-4-2h1v1h-1v-1zm-2-2h1v1h-1v-1zm-2-2h1v1H7v-1zm-2-2h1v1H5v-1zm-2 0h1v1H3v-1zm10-2h1v1h-1v-1zm-4 4h1v1h-1v-1zm6-2h1v1h-1v-1zm2 0h1v1h-1v-1zm-6 0h1v1h-1v-1zm-2-4h1v1h-1v-1zm-2 0h1v1h-1v-1zm-2-4h1v1H7v-1zm-4 0h1v1H3v-1zm14 10h1v1h-1v-1zm-4 2h1v1h-1v-1zm2 2h1v1h-1v-1zm4-4h1v1h-1v-1z"
      />
    </svg>
  );
}
