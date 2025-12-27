import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { QrCode } from "@/components/ui/qr-code";
import { AnimatedSection } from "../ui/animated-section";

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.39,13.3a3.56,3.56,0,0,1,2.15,3.31A3.48,3.48,0,0,1,19.3,20a3.67,3.67,0,0,1-4.42-3.31,1.38,1.38,0,0,1,1.09-.34,1.4,1.4,0,0,1,1.15.39,1.83,1.83,0,0,0,2.1.95A1.8,1.8,0,0,0,19.39,13.3Zm-7.23-6.8a3.21,3.21,0,0,1,2-3.08,3.3,3.3,0,0,0-2.82,1.86,3.13,3.13,0,0,0-1.89,3,3.49,3.49,0,0,1,2.69-1.78Z" />
    <path d="M15.82,4.86a6.45,6.45,0,0,0-4.4,2.3c-1.25,1.4-2.22,3.63-2.22,5.71,0,2.83,1.4,5.43,3.12,7.12A5.4,5.4,0,0,0,15,21.37a5.16,5.16,0,0,0,3.69-1.88,1.35,1.35,0,0,1,1.11-.71,1.32,1.32,0,0,1,1.2.78,6.3,6.3,0,0,1-3.41,2.33c-1.39.73-3,1-4.88.94a7.6,7.6,0,0,1-6.19-3.26,8,8,0,0,1-2.2-6.1c0-4.5,2.83-7,5.55-7.1a6.3,6.3,0,0,1,5,2.4Z" />
  </svg>
);

const GooglePlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M2.7,2.22a1,1,0,0,0-.49.89V20.89a1,1,0,0,0,.49.89l8.63-8.62Z" />
    <path d="M12.08,12,19.9,3.53a1.28,1.28,0,0,0-1.13-.63H4.37Z" />
    <path d="M12.08,12,19.9,20.47a1.28,1.28,0,0,1-1.13.63H4.37Z" />
    <path d="m19.9 11.3-4.4-4.42-3.42 3.43 7.82.99z" />
    <path d="m19.9 12.7-7.82.99 3.42 3.43 4.4-4.42z" />
  </svg>
);

export function DownloadAppSection() {
  return (
    <AnimatedSection id="download" className="bg-background">
      <div className="container mx-auto px-6 py-20 md:py-32">
        <Card className="bg-primary text-primary-foreground">
          <div className="grid items-center gap-8 p-8 md:grid-cols-3 md:p-12">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold tracking-tight md:text-5xl font-headline">
                Take Yaloo with You
              </h2>
              <p className="mt-4 max-w-xl text-lg text-primary-foreground/80">
                Scan the QR code to download the Yaloo app. Your intelligent travel companion, available on iOS and Android.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button variant="secondary" size="lg" className="h-14 text-base" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                        <AppleIcon className="h-7 w-7 mr-3" />
                        <div>
                            <p className="text-xs text-left">Download on the</p>
                            <p className="font-semibold text-lg leading-tight">App Store</p>
                        </div>
                    </a>
                </Button>
                <Button variant="secondary" size="lg" className="h-14 text-base" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                        <GooglePlayIcon className="h-6 w-6 mr-3" />
                        <div>
                            <p className="text-xs text-left">GET IT ON</p>
                            <p className="font-semibold text-lg leading-tight">Google Play</p>
                        </div>
                    </a>
                </Button>
              </div>
            </div>
            <div className="flex justify-center md:justify-end">
              <Card className="bg-white p-4">
                <CardContent className="p-0">
                  <QrCode className="h-40 w-40" />
                </CardContent>
              </Card>
            </div>
          </div>
        </Card>
      </div>
    </AnimatedSection>
  );
}
