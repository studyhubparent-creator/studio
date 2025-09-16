import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const classes = [
  {
    id: "class-science",
    title: "Class 11th & 12th - Science",
    description: "Comprehensive coaching for Physics, Chemistry, Maths, and Biology. We focus on building a strong foundation for competitive exams like JEE and NEET.",
    subjects: ["Physics", "Chemistry", "Maths", "Biology"],
  },
  {
    id: "class-commerce",
    title: "Class 11th & 12th - Commerce",
    description: "Expert guidance in Accountancy, Business Studies, and Economics to prepare students for CA, CS, and other professional courses.",
    subjects: ["Accountancy", "Business Studies", "Economics"],
  },
  {
    id: "class-10",
    title: "Class 10th - Board Exam Prep",
    description: "Intensive preparation for Class 10th board examinations, covering all major subjects to ensure top scores and a strong future academic base.",
    subjects: ["Maths", "Science", "Social Studies", "English"],
  },
  {
    id: "class-maths",
    title: "Foundation Mathematics",
    description: "Specialized batches for students from Class 8th to 10th to build strong mathematical concepts and problem-solving skills from an early age.",
    subjects: ["Algebra", "Geometry", "Trigonometry"],
  },
];

function getImage(id: string) {
  return PlaceHolderImages.find((img) => img.id === id);
}

export default function ClassesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Our Classes</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our range of courses designed for academic excellence and conceptual clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {classes.map((cls) => {
            const classImage = getImage(cls.id);
            return (
              <Card key={cls.title} className="flex flex-col">
                {classImage && (
                  <Image
                    src={classImage.imageUrl}
                    alt={classImage.description}
                    data-ai-hint={classImage.imageHint}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                )}
                <CardHeader>
                  <CardTitle>{cls.title}</CardTitle>
                  <CardDescription className="pt-2">{cls.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <h4 className="font-semibold mb-2 text-sm text-foreground">Key Subjects:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cls.subjects.map((subject) => (
                      <span key={subject} className="bg-accent/50 text-primary text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {subject}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href="/signup">Enroll Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
