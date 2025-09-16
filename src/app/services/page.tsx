import { Users, Award, BookCopy, ClipboardCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: Users,
    title: "Personalized Attention",
    description: "We maintain small batch sizes to ensure that every student receives individual attention. Our teachers are able to focus on the unique learning needs of each student, providing tailored guidance and support."
  },
  {
    icon: Award,
    title: "Expert & Experienced Faculty",
    description: "Our team consists of highly qualified and experienced teachers who are experts in their respective subjects. They are dedicated to creating a supportive and motivating learning environment."
  },
  {
    icon: BookCopy,
    title: "Comprehensive Study Material",
    description: "We provide meticulously prepared study materials, including detailed notes, practice question banks, and solutions to previous years' papers to help students excel in their exams."
  },
  {
    icon: ClipboardCheck,
    title: "Regular Assessments & Feedback",
    description: "We conduct regular topic-wise tests, surprise tests, and full-length mock exams to track student progress. Detailed feedback is provided to help students identify their strengths and areas for improvement."
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Our Services</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We are dedicated to providing the best educational services to foster academic growth and success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-5xl mx-auto">
          {services.map((service) => (
            <Card key={service.title}>
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
