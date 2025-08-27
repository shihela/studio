import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Globe, Megaphone, Brush, Zap, Code, HelpingHand, GraduationCap, Mail } from "lucide-react"

const services = [
  {
    icon: <Globe className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Website",
    content: "We build professional websites to enhance your business credibility. Options include Company Profiles, E-commerce Stores, and Landing Pages.",
    price: "Starts from IDR 2,500,000",
  },
  {
    icon: <Megaphone className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Ads",
    content: "Expand your reach with targeted advertising campaigns on platforms like Facebook, Instagram, and Google.",
    price: "Custom quote based on budget",
  },
  {
    icon: <Brush className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Redesain/Speed/SEO",
    content: "Improve your existing website's design, loading speed, and search engine ranking to attract and retain more visitors.",
    price: "Starts from IDR 1,500,000",
  },
  {
    icon: <Mail className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Undangan Digital",
    content: "Create beautiful and interactive digital invitations for your special events like weddings, birthdays, or corporate gatherings.",
    price: "Starts from IDR 500,000",
  },
  {
    icon: <Code className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Fullstack",
    content: "Comprehensive development services covering both front-end and back-end for complex web applications.",
    price: "Project-based custom quote",
  },
  {
    icon: <Zap className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Kustom Plugin",
    content: "Need a specific feature for your WordPress site? We develop custom plugins tailored to your unique requirements.",
    price: "Starts from IDR 3,000,000",
  },
  {
    icon: <HelpingHand className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Supporting",
    content: "Ongoing support and maintenance to ensure your website runs smoothly and securely.",
    price: "Monthly retainers available",
  },
  {
    icon: <GraduationCap className="h-5 w-5 mr-3 text-primary" />,
    title: "Layanan Belajar",
    content: "Join our classes to learn about digital marketing, website development, and more. Free and paid courses available.",
    price: "Free & Paid options",
  },
]

export function ServiceList() {
  return (
    <div className="animate-in fade-in-50 duration-300">
      <Accordion type="single" collapsible className="w-full">
        {services.map((service, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
              <div className="flex items-center">
                {service.icon}
                {service.title}
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-2 pt-1 pb-4 pl-11">
              <p className="text-muted-foreground">{service.content}</p>
              <Badge variant="secondary">{service.price}</Badge>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
