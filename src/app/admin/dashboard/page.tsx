import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Placeholder data for testimonials
const testimonials = [
  {
    quote: "The teachers at Study Hub are exceptional. They made complex topics easy to understand and were always available to clear our doubts. My son's confidence and grades have improved significantly.",
    parentName: "Mrs. Sharma",
    studentInfo: "Parent of a Class 12th Student",
    status: "Approved"
  },
  {
    quote: "A fantastic learning environment. The small batch size ensures personalized attention, and the regular tests helped my daughter stay on track. Highly recommended for board exam preparation.",
    parentName: "Mr. Patel",
    studentInfo: "Parent of a Class 10th Student",
    status: "Pending"
  },
  {
    quote: "The study material provided is very comprehensive. It covers everything needed for both board and competitive exams. The faculty's dedication is truly commendable.",
    parentName: "Mrs. Khan",
    studentInfo: "Parent of a Class 11th Science Student",
    status: "Approved"
  },
  {
    quote: "We are very happy with our daughter's progress. The teachers are not just focused on academics but also on the overall development of the student. Thank you, Study Hub!",
    parentName: "Mr. and Mrs. Gupta",
    studentInfo: "Parents of a Class 12th Commerce Student",
    status: "Approved"
  },
];


export default function AdminDashboard() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-primary mb-8">Admin Dashboard</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Manage Testimonials</CardTitle>
          <CardDescription>
            Review, approve, or delete parent testimonials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Review</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map((testimonial, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium italic text-muted-foreground">"{testimonial.quote}"</TableCell>
                  <TableCell>
                    <div className="font-semibold">{testimonial.parentName}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.studentInfo}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={testimonial.status === "Approved" ? "default" : "secondary"}>
                      {testimonial.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {/* Placeholder for action buttons */}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}