import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Target, BookHeart, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function getImage(id: string) {
  return PlaceHolderImages.find((img) => img.id === id);
}

const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To provide quality education and mentorship that empowers students to achieve their academic and personal goals, fostering a lifelong love for learning.",
    },
    {
      icon: BookHeart,
      title: "Our Vision",
      description: "To be the most trusted and effective learning center in the region, recognized for our commitment to student success and innovative teaching methods.",
    },
    {
      icon: Users,
      title: "Our Values",
      description: "We believe in integrity, dedication, personalized attention, and creating a supportive and motivating environment for every student.",
    },
]

export default function AboutPage() {
    const aboutImage = getImage('about-us-image');
    
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">About Study Hub Central</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                Discover the story, mission, and people behind our success in shaping futures.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            <div className="space-y-6 text-foreground/90">
                <h2 className="text-2xl font-semibold text-primary">Who We Are</h2>
                <p>
                Study Hub Central was founded with a simple yet powerful goal: to make quality education accessible and effective. What started as a small group of passionate educators has grown into a thriving learning community, helping hundreds of students from Ankleshwar and beyond to excel in their studies.
                </p>
                <p>
                We specialize in comprehensive coaching for science and commerce streams for classes 11th and 12th. Our teaching philosophy is centered around building strong conceptual foundations, encouraging critical thinking, and providing personalized guidance to address each student's unique learning needs.
                </p>
                <p>
                Our address is 94086 Knowledge Park, Near Central Square, Ankleshwar, Gujarat. We are proud to be a part of this community.
                </p>
            </div>
            <div>
            {aboutImage && (
                <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                width={800}
                height={600}
                className="rounded-lg shadow-xl"
                />
            )}
            </div>
        </div>

        <div className="mt-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Core Principles</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    The foundation of our educational approach.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {values.map((value, index) => (
                    <Card key={index} className="text-center">
                        <CardHeader>
                            <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                                <value.icon className="h-8 w-8" />
                            </div>
                            <CardTitle className="pt-4">{value.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{value.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
}
