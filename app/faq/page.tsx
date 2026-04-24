"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

const faqs = [
  {
    category: "General",
    questions: [
      {
        question: "What services does MVAD provide?",
        answer: "MVAD provides comprehensive business solutions including business consulting, construction management, event management, software development, and AMC (Annual Maintenance Contract) services for both residential and industrial clients."
      },
      {
        question: "How long has MVAD been in business?",
        answer: "MVAD was founded in 2020 and has been delivering integrated business solutions for over 4 years, serving 500+ satisfied clients across various industries."
      },
      {
        question: "What makes MVAD different from other service providers?",
        answer: "Our 'From Idea to Completion' approach means you work with one integrated team instead of multiple vendors. This ensures better communication, consistent quality, and faster project delivery."
      },
      {
        question: "Do you work with small businesses or only large corporations?",
        answer: "We work with businesses of all sizes, from startups and small businesses to large corporations. Our solutions are scalable and customized to meet your specific needs and budget."
      }
    ]
  },
  {
    category: "Business Consulting",
    questions: [
      {
        question: "What does your business consulting process involve?",
        answer: "Our consulting process includes strategic planning, market analysis, business process optimization, financial planning, and change management. We start with a comprehensive assessment and develop customized strategies for your growth."
      },
      {
        question: "How long does a typical consulting engagement last?",
        answer: "Consulting engagements vary based on project scope. Short-term projects may last 4-8 weeks, while comprehensive business transformations can take 6-12 months. We provide clear timelines during our initial consultation."
      },
      {
        question: "Do you provide ongoing support after the consulting project?",
        answer: "Yes, we offer ongoing support and monitoring to ensure successful implementation of our recommendations. This includes regular check-ins, performance reviews, and adjustments as needed."
      }
    ]
  },
  {
    category: "Construction",
    questions: [
      {
        question: "What types of construction projects do you handle?",
        answer: "We handle residential, commercial, and industrial construction projects including new builds, renovations, extensions, and specialized facilities. Our expertise covers project management, quality control, and timeline management."
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes, MVAD is fully licensed and insured. We maintain all necessary certifications and insurance coverage to protect our clients and ensure compliance with local regulations."
      },
      {
        question: "How do you ensure projects stay on budget and schedule?",
        answer: "We use advanced project management tools, regular progress monitoring, and proactive communication. Our experienced team identifies potential issues early and implements solutions to keep projects on track."
      }
    ]
  },
  {
    category: "Software Development",
    questions: [
      {
        question: "What technologies do you work with?",
        answer: "We work with modern technologies including React, Next.js, Node.js, Python, cloud platforms (AWS, Azure), mobile development (React Native, Flutter), and various databases and APIs."
      },
      {
        question: "Do you provide ongoing maintenance and support?",
        answer: "Yes, we offer comprehensive maintenance packages including bug fixes, security updates, feature enhancements, and technical support. Our AMC services ensure your software stays current and secure."
      },
      {
        question: "Can you integrate with our existing systems?",
        answer: "Absolutely. We specialize in system integration and can connect new solutions with your existing software, databases, and third-party services through APIs and custom integrations."
      }
    ]
  },
  {
    category: "Event Management",
    questions: [
      {
        question: "What types of events do you manage?",
        answer: "We manage corporate events, conferences, product launches, weddings, private parties, and large-scale public events. Our services include planning, coordination, vendor management, and on-site execution."
      },
      {
        question: "How far in advance should we book your services?",
        answer: "For best results, we recommend booking 3-6 months in advance for major events. However, we can accommodate shorter timelines depending on the event scope and our availability."
      },
      {
        question: "Do you handle vendor coordination?",
        answer: "Yes, we manage all vendor relationships including catering, entertainment, audio/visual equipment, decorations, and logistics. We have established partnerships with trusted vendors to ensure quality service."
      }
    ]
  },
  {
    category: "AMC Services",
    questions: [
      {
        question: "What's included in your AMC packages?",
        answer: "Our AMC packages include preventive maintenance, 24/7 emergency support, regular inspections, electrical and plumbing services, HVAC maintenance, and detailed reporting. Packages are customized based on your specific needs."
      },
      {
        question: "How quickly do you respond to emergency calls?",
        answer: "We provide 24/7 emergency support with response times of 2-4 hours for critical issues and same-day service for non-critical maintenance requests."
      },
      {
        question: "Can I customize my AMC package?",
        answer: "Yes, all our AMC packages are fully customizable. We assess your property or facility and create a maintenance plan that fits your specific requirements and budget."
      }
    ]
  }
];

export default function FAQPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">FAQ</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked <span className="mvad-gradient-text">Questions</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our services, processes, and how we can help your business succeed.
          </p>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <Card className="p-8 mvad-glass border-0">
                <h2 className="text-2xl font-bold mb-6 text-mvad-blue">
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${category.category}-${index}`}
                      className="border border-border/50 rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="font-medium">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="p-12 mvad-glass border-0">
            <h2 className="text-3xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our team is here to help. 
              Contact us for personalized assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-3 bg-mvad-blue text-white rounded-lg font-medium hover:bg-mvad-blue/90 transition-colors"
              >
                Contact Us
              </motion.a>
              <motion.a
                href="https://wa.me/1234567890?text=Hi! I have a question about your services."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-8 py-3 border border-mvad-green text-mvad-green rounded-lg font-medium hover:bg-mvad-green/10 transition-colors"
              >
                WhatsApp Us
              </motion.a>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}