import { AnimatedSection } from "../ui/animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

const contactDetails = [
  {
    icon: <MapPin className="h-8 w-8 text-primary" />,
    title: "Our Office",
    info: "123 Yaloo Street, Colombo, Sri Lanka",
  },
  {
    icon: <Mail className="h-8 w-8 text-primary" />,
    title: "Email Us",
    info: "hello@yaloo.com",
  },
  {
    icon: <Phone className="h-8 w-8 text-primary" />,
    title: "Call Us",
    info: "+94 11 234 5678",
  },
];

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className="container mx-auto px-6 py-20 md:py-32 bg-background">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl font-headline">
          Get in Touch
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Have questions or want to partner with us? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {contactDetails.map((detail, index) => (
          <Card key={index} className="text-center">
            <CardHeader className="items-center">
              <div className="rounded-full bg-primary/10 p-4">
                {detail.icon}
              </div>
              <CardTitle className="mt-4 font-headline text-xl">{detail.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{detail.info}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AnimatedSection>
  );
}
