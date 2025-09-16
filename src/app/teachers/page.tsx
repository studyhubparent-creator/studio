import { User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const teachers = [
    { id: "teacher1", name: "Ritesh Kumar", subject: "Maths", experience: "27+ years" },
    { id: "teacher2", name: "Sudhakar Patil", subject: "English", experience: "30+ years" },
    { id: "teacher3", name: "Birender Sir", subject: "Expert Teacher", experience: "10+ years" },
    { id: "teacher4", name: "Harish Chandra Patel", subject: "Chemistry", experience: "20+ years" },
    { id: "teacher5", name: "B D Pandey", subject: "Physics", experience: "15+ years" },
];

export default function TeachersPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Our Teachers</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Meet our dedicated and experienced educators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-16">
          {teachers.map((teacher) => (
            <Card key={teacher.id} className="text-center">
              <CardContent className="pt-6">
                <Avatar className="h-32 w-32 mx-auto">
                  <AvatarFallback>
                    <User className="h-16 w-16" />
                  </AvatarFallback>
                </Avatar>
              </CardContent>
              <CardHeader>
                <CardTitle>{teacher.name}</CardTitle>
                <CardDescription>{teacher.subject}</CardDescription>
              </CardHeader>
              <CardFooter className="justify-center">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-400" />
                    <span>{teacher.experience} Experience</span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
