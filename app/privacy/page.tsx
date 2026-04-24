"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield, Eye, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const sections = [
  {
    title: "Information We Collect",
    content: [
      "Personal information you provide when contacting us (name, email, phone number)",
      "Information collected through our website (IP address, browser type, pages visited)",
      "Cookies and similar tracking technologies for website functionality",
      "Project-related information when you engage our services"
    ]
  },
  {
    title: "How We Use Your Information",
    content: [
      "To respond to your inquiries and provide requested services",
      "To improve our website and user experience",
      "To send you relevant updates about our services (with your consent)",
      "To comply with legal obligations and protect our rights"
    ]
  },
  {
    title: "Information Sharing",
    content: [
      "We do not sell, trade, or rent your personal information to third parties",
      "We may share information with trusted service providers who assist in our operations",
      "We may disclose information when required by law or to protect our rights",
      "Business transfers: Information may be transferred if we merge with or are acquired by another company"
    ]
  },
  {
    title: "Data Security",
    content: [
      "We implement appropriate security measures to protect your information",
      "SSL encryption is used to secure data transmission",
      "Access to personal information is restricted to authorized personnel only",
      "Regular security assessments and updates to our systems"
    ]
  },
  {
    title: "Your Rights",
    content: [
      "Access: You can request access to your personal information",
      "Correction: You can request correction of inaccurate information",
      "Deletion: You can request deletion of your personal information",
      "Opt-out: You can unsubscribe from marketing communications at any time"
    ]
  },
  {
    title: "Cookies Policy",
    content: [
      "Essential cookies for website functionality",
      "Analytics cookies to understand website usage (Google Analytics)",
      "You can control cookie preferences through your browser settings",
      "Disabling cookies may affect website functionality"
    ]
  }
];

export default function PrivacyPolicyPage() {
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
          
          <Badge variant="outline" className="mb-4">Privacy Policy</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Privacy <span className="mvad-gradient-text">Policy</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            At MVAD, we are committed to protecting your privacy and ensuring the security 
            of your personal information. This Privacy Policy explains how we collect, use, 
            and safeguard your information.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>
        </motion.div>

        {/* Privacy Sections */}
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
                    <Shield className="h-6 w-6 text-mvad-blue" />
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-mvad-blue rounded-full mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="p-8 mvad-glass border-0">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="text-2xl flex items-center gap-3">
                <Mail className="h-6 w-6 text-mvad-green" />
                Contact Us About Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0">
              <p className="text-muted-foreground mb-6 leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, 
                please contact us:
              </p>
              <div className="space-y-2 text-muted-foreground">
                <p><strong>Email:</strong> privacy@mvad.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> 123 Business District, City, State 12345</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Updates Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-4">
              <Eye className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
                  Policy Updates
                </h3>
                <p className="text-blue-600 dark:text-blue-300 text-sm leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any 
                  material changes by posting the new Privacy Policy on this page and updating 
                  the "Last updated" date. We encourage you to review this Privacy Policy 
                  periodically for any changes.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}