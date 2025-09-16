"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, Award } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const achievements = [
  { name: "Lakshya Yadav", details: "Class 11th Commerce", score: "90%" },
  { name: "Ritu Chaudhary", details: "Class 12th Science", score: "94.88%" },
  { name: "Ruchi Shah", details: "Class 12th", score: "89%" },
];

const teachers = [
  { id: "teacher1", name: "Ritesh Kumar", subject: "Maths", experience: "27+ years" },
  { id: "teacher2", name: "Sudhakar Patil", subject: "English", experience: "30+ years" },
  { id: "teacher3", name: "Birender Sir", subject: "Expert Teacher", experience: "10+ years" },
  { id: "teacher4", name: "Harish Chandra Patel", subject: "Chemistry", experience: "20+ years" },
  { id: "teacher5", name: "B D Pandey", subject: "Physics", experience: "15+ years" },
];

function getImage(id: string) {
  return PlaceHolderImages.find((img) => img.id === id);
}

export default function Home() {
  const heroImage = getImage("hero");

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
            />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 leading-tight drop-shadow-lg">
            Unlock Your Potential at Study Hub Central
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mb-8 drop-shadow-md">
            Dedicated teachers, proven results. Join us to build a brighter future.
          </p>
          <Button asChild size="lg">
            <Link href="/classes">Explore Our Classes <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>

      <section className="bg-primary/5 py-8">
        <div className="container mx-auto">
          <Carousel
            opts={{ loop: true, align: "start" }}
            plugins={[Autoplay({ delay: 3000, stopOnInteraction: false })]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {achievements.map((ach, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <div className="flex items-center gap-4 bg-background p-4 rounded-lg shadow-sm border">
                      <div className="bg-accent/50 text-primary p-3 rounded-full">
                        <Award className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{ach.name}</p>
                        <p className="text-sm text-muted-foreground">{ach.details}</p>
                      </div>
                      <p className="ml-auto text-xl font-bold text-primary">{ach.score}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Expert Educators</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced faculty dedicated to your success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {teachers.map((teacher) => {
              const teacherImage = getImage(teacher.id);
              return (
              <Card key={teacher.name} className="text-center overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 shadow-md hover:shadow-xl">
                <CardContent className="p-0">
                  {teacherImage && (
                    <Image
                      src={teacherImage.imageUrl}
                      alt={`Photo of ${teacher.name}`}
                      data-ai-hint={teacherImage.imageHint}
                      width={400}
                      height={400}
                      className="w-full h-56 object-cover"
                    />
                  )}
                </CardContent>
                <CardHeader className="pt-4 pb-2">
                  <CardTitle className="text-lg">{teacher.name}</CardTitle>
                  <CardDescription>{teacher.subject}</CardDescription>
                </CardHeader>
                <CardFooter className="justify-center pb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-400" />
                    <span>{teacher.experience} Experience</span>
                  </div>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
}
