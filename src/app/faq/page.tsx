import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What subjects and classes do you offer coaching for?",
    answer:
      "We primarily offer coaching for Class 11th and 12th in both Science (Physics, Chemistry, Maths, Biology) and Commerce (Accountancy, Business Studies, Economics) streams. We also have foundation batches for students from Class 8th to 10th.",
  },
  {
    question: "What is the duration of the courses?",
    answer:
      "Our main courses for Class 11th and 12th are year-long programs that align with the academic calendar. We also offer short-term crash courses and test series.",
  },
  {
    question: "How are student's progress and performance tracked?",
    answer:
      "We conduct regular topic-wise tests, surprise tests, and full-length mock exams. Performance reports are shared with parents on a regular basis, and we hold parent-teacher meetings to discuss progress.",
  },
  {
    question: "What is the batch size?",
    answer:
      "We maintain small batch sizes to ensure every student receives personalized attention from our teachers. This allows for better interaction and doubt-clearing sessions.",
  },
  {
    question: "Do you provide study materials?",
    answer:
      "Yes, we provide comprehensive and meticulously prepared study materials, including detailed notes, practice question banks, and solutions to previous years' papers.",
  },
  {
    question: "How can I enroll my child?",
    answer:
      "You can visit our center at the address provided on our website for a counseling session and to complete the admission formalities. You can also call us at 94086 62622 or email us at studyhubank@gmail.com to schedule an appointment.",
  },
];

export default function FaqPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Find answers to common questions about our classes, admission
            process, and more.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-16">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
