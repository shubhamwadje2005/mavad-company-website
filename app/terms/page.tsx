"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, FileText, AlertTriangle, Scale, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const sections = [
  {
    title: "Acceptance of Terms",
    content: [
      "By accessing and using MVAD's website and services, you accept and agree to be bound by these Terms of Service",
      "If you do not agree to these terms, please do not use our website or services",
      "We reserve the right to modify these terms at any time with notice",
      "Continued use of our services after changes constitutes acceptance of new terms"
    ]
  },
  {
    title: "Services Description",
    content: [
      "MVAD provides business consulting, construction, event management, software development, and AMC services",
      "Service descriptions on our website are for general information purposes",
      "Specific service terms will be outlined in individual contracts or agreements",
      "We reserve the right to modify or discontinue services with appropriate notice"
    ]
  },
  {
    title: "User Responsibilities",
    content: [
      "Provide accurate and complete information when requesting services",
      "Use our website and services in compliance with applicable laws",
      "Respect intellectual property rights and confidential information",
      "Notify us promptly of any unauthorized use of your account or information"
    ]
  },
  {
    title: "Intellectual Property",
    content: [
      "All content on our website is owned by MVAD or our licensors",
      "You may not reproduce, distribute, or create derivative works without permission",
      "Client work products are governed by individual service agreements",
      "We respect third-party intellectual property rights and expect users to do the same"
    ]
  },
  {
    title: "Limitation of Liability",
    content: [
      "MVAD's liability is limited to the maximum extent permitted by law",
      "We are not liable for indirect, incidental, or consequential damages",
      "Our total liability shall not exceed the amount paid for the specific service",
      "Some jurisdictions do not allow limitation of liability, so these limits may not apply to you"
    ]
  },
  {
    title: "Privacy and Data Protection",
    content: [
      "Your privacy is important to us - please review our Privacy Policy",
      "We collect and use information as described in our Privacy Policy",
      "We implement appropriate security measures to protect your information",
      "You have rights regarding your personal information as outlined in our Privacy Policy"
    ]
  },
  {
    title: "Termination",
    content: [
      "Either party may terminate services with appropriate notice as specified in service agreements",
      "We may suspend or terminate access to our website for violations of these terms",
      "Upon termination, certain provisions of these terms will survive",
      "Termination does not affect rights and obligations that accrued before termination"
    ]
  },
  {
    title: "Governing Law",
    content: [
      "These terms are governed by the laws of [Your State/Country]",
      "Any disputes will be resolved in the courts of [Your Jurisdiction]",
      "If any provision is found unenforceable, the remaining provisions remain in effect",
      "These terms constitute the entire agreement between you and MVAD regarding website use"
    ]
  }
];

export default function TermsOfServicePage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          
          <Badge variant="outline" className="mb-4">Terms of Service</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Terms of <span className="mvad-gradient-text">Service</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            These Terms of Service govern your use of MVAD's website and services. 
            Please read these terms carefully before using our services.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-8 mb-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-8 mvad-glass border-0">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <Scale className="h-6 w-6 text-mvad-purple" />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-mvad-purple rounded-full mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="p-8 bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
            <div className="flex items-start gap-4">
              <AlertTriangle className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200 mb-2">
                  Important Notice
                </h3>
                <p className="text-orange-600 dark:text-orange-300 text-sm leading-relaxed">
                  These terms are legally binding. If you have questions about any provision, 
                  please contact us before using our services. Individual service agreements 
                  may contain additional terms specific to those services.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 mvad-glass border-0">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-2xl flex items-center gap-3">
                <FileText className="h-6 w-6 text-mvad-green" />
                Questions About These Terms?
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0">
              <p className="text-muted-foreground mb-6 leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2 text-muted-foreground mb-6">
                <p><strong>Email:</strong> legal@mvad.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> 123 Business District, City, State 12345</p>
              </div>
              <Button asChild>
                <Link href="/contact">
                  Contact Us
                </Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}