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
    question: "How do you prepare students for competitive exams like JEE and NEET alongside board exams?",
    answer:
      "Our curriculum is designed to be integrated. We cover concepts from the ground up, focusing on both board exam patterns and the problem-solving skills required for competitive exams. We conduct separate doubt-clearing sessions and provide specialized material for JEE/NEET aspirants.",
  },
  {
    question: "What is the batch size?",
    answer:
      "We believe in quality over quantity. Our batch sizes are kept small to ensure every student receives personalized attention from our teachers. This allows for better interaction, understanding, and doubt-clearing.",
  },
  {
    question: "What are the timings of the classes? Are they flexible?",
    answer:
      "Classes are typically held in the evenings after school hours. We try to offer a couple of batch timings to accommodate different school schedules. Please contact our front desk for the latest schedule.",
  },
  {
    question: "How are student's progress and performance tracked?",
    answer:
      "We conduct regular topic-wise tests, surprise tests, and full-length mock exams. Performance reports are shared with parents through our portal, and we hold parent-teacher meetings every quarter to discuss progress and strategies for improvement.",
  },
  {
    question: "Do you provide study materials?",
    answer:
      "Yes, we provide comprehensive and meticulously prepared study materials, including detailed notes, practice question banks, and solutions to previous years' papers. Our material is updated regularly to keep up with the latest exam patterns.",
  },
  {
    question: "How can I enroll my child?",
    answer:
      "You can visit our center for a counseling session with our academic advisor and to complete the admission formalities. You can also call us at 94086 62622 or email us at studyhubank@gmail.com to schedule an appointment.",
  },
  {
    question: "How do you ensure the safety of students at the coaching center?",
    answer: "The safety of our students is our top priority. Our premises are monitored by CCTV cameras, and we have dedicated staff to ensure a safe and secure environment for everyone."
  }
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
