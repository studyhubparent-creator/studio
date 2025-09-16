
import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const contactInfo = [
    {
        icon: MapPin,
        title: "Our Address",
        content: "94086 Knowledge Park, Near Central Square, Ankleshwar, Gujarat",
    },
    {
        icon: Phone,
        title: "Phone Number",
        content: "94086 62622",
        href: "tel:9408662622",
    },
    {
        icon: Mail,
        title: "Email Address",
        content: "studyhubank@gmail.com",
        href: "mailto:studyhubank@gmail.com",
    },
];

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We'd love to hear from you. Get in touch with us for any inquiries.
          </p>
        </div>

        <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactInfo.map((info) => (
            <Card key={info.title} className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <info.icon className="h-8 w-8" />
                </div>
                <CardTitle className="pt-4">{info.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {info.href ? (
                    <a href={info.href} className="text-muted-foreground hover:text-primary transition-colors">{info.content}</a>
                ) : (
                    <p className="text-muted-foreground">{info.content}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
