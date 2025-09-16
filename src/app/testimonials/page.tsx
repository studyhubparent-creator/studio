import { Star, User } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

const testimonials = [
  {
    quote: "The teachers at Study Hub are exceptional. They made complex topics easy to understand and were always available to clear our doubts. My son's confidence and grades have improved significantly.",
    parentName: "Mrs. Sharma",
    studentInfo: "Parent of a Class 12th Student"
  },
  {
    quote: "A fantastic learning environment. The small batch size ensures personalized attention, and the regular tests helped my daughter stay on track. Highly recommended for board exam preparation.",
    parentName: "Mr. Patel",
    studentInfo: "Parent of a Class 10th Student"
  },
  {
    quote: "The study material provided is very comprehensive. It covers everything needed for both board and competitive exams. The faculty's dedication is truly commendable.",
    parentName: "Mrs. Khan",
    studentInfo: "Parent of a Class 11th Science Student"
  },
  {
    quote: "We are very happy with our daughter's progress. The teachers are not just focused on academics but also on the overall development of the student. Thank you, Study Hub!",
    parentName: "Mr. and Mrs. Gupta",
    studentInfo: "Parents of a Class 12th Commerce Student"
  },
];

export default function TestimonialsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Testimonials</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            See what our students and parents have to say about us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                    <Avatar className="h-12 w-12 mr-4">
                        <AvatarFallback>
                            <User className="h-6 w-6" />
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold text-foreground">{testimonial.parentName}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.studentInfo}</p>
                    </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
              </CardContent>
              <CardHeader className="pt-2 mt-auto">
                <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
