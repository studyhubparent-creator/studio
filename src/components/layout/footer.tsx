import Link from "next/link";
import { BookOpen, Mail, Phone, Twitter, Facebook, Instagram, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50 text-muted-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl mb-4">
              <BookOpen className="h-6 w-6" />
              <span className="font-headline">Study Hub</span>
            </Link>
            <p className="text-sm">Excellence in Education.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/teachers" className="text-sm hover:text-primary transition-colors">Teachers</Link></li>
              <li><Link href="/classes" className="text-sm hover:text-primary transition-colors">Classes</Link></li>
              <li><Link href="/services" className="text-sm hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/testimonials" className="text-sm hover:text-primary transition-colors">Testimonials</Link></li>
              <li><Link href="/faq" className="text-sm hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span>94086 Knowledge Park, Near Central Square, Ankleshwar, Gujarat</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:9408662622" className="hover:text-primary transition-colors">94086 62622</a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:studyhubank@gmail.com" className="hover:text-primary transition-colors">studyhubank@gmail.com</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
            </div>
            <div className="mt-4">
                <h3 className="font-semibold text-foreground mb-4">Admin</h3>
                <ul className="space-y-2">
                    <li><Link href="/admin/login" className="text-sm hover:text-primary transition-colors">Admin Login</Link></li>
                </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Study Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
