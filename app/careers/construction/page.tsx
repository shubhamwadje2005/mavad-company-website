"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, DollarSign, CheckCircle, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const jobDetails = {
  title: "Construction Project Manager",
  department: "Construction",
  location: "Multiple Locations",
  type: "Full-time",
  salary: "$70,000 - $100,000",
  experience: "5+ years",
  posted: "2 days ago"
};

const responsibilities = [
  "Lead construction projects from planning phase to completion",
  "Coordinate with architects, engineers, and subcontractors",
  "Ensure projects meet quality standards, budget, and timeline requirements",
  "Manage project documentation and reporting",
  "Conduct regular site inspections and safety assessments",
  "Resolve construction issues and implement solutions",
  "Communicate project progress to stakeholders and clients",
  "Ensure compliance with building codes and regulations"
];

const requirements = [
  "Bachelor's degree in Construction Management, Civil Engineering, or related field",
  "PMP (Project Management Professional) certification preferred",
  "Minimum 5 years of construction project management experience",
  "Strong knowledge of construction methods, materials, and regulations",
  "Excellent leadership and communication skills",
  "Proficiency in project management software (MS Project, Primavera)",
  "Experience with AutoCAD and other construction software",
  "Valid driver's license and ability to travel to project sites"
];

const benefits = [
  "Competitive salary with performance bonuses",
  "Comprehensive health, dental, and vision insurance",
  "401(k) retirement plan with company matching",
  "Professional development and certification support",
  "Company vehicle or vehicle allowance",
  "Flexible work arrangements when not on-site",
  "Paid time off and holidays",
  "Career advancement opportunities"
];

const companyHighlights = [
  {
    icon: Award,
    title: "Industry Recognition",
    description: "Award-winning construction projects and safety record"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Work with experienced professionals and industry leaders"
  },
  {
    icon: CheckCircle,
    title: "Quality Focus",
    description: "Commitment to excellence in every project we deliver"
  }
];

export default function ConstructionCareersPage() {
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
            <Link href="/careers">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Careers
            </Link>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Job Details */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-4xl font-bold">{jobDetails.title}</h1>
                <Badge variant="secondary">{jobDetails.department}</Badge>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mb-6 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {jobDetails.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {jobDetails.type}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  {jobDetails.salary}
                </div>
                <Badge variant="outline">Posted {jobDetails.posted}</Badge>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Join our construction team as a Project Manager and lead exciting construction projects 
                from conception to completion. You'll work with a talented team of professionals to 
                deliver high-quality construction projects that exceed client expectations.
              </p>
            </motion.div>

            {/* Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-8 mvad-glass border-0">
                <h2 className="text-2xl font-bold mb-6">Key Responsibilities</h2>
                <ul className="space-y-3">
                  {responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-mvad-green mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-8 mvad-glass border-0">
                <h2 className="text-2xl font-bold mb-6">Requirements & Qualifications</h2>
                <ul className="space-y-3">
                  {requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-mvad-blue mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-8 mvad-glass border-0">
                <h2 className="text-2xl font-bold mb-6">Benefits & Perks</h2>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-mvad-purple mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Apply Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 mvad-glass border-0 sticky top-24">
                <h3 className="text-xl font-bold mb-4">Ready to Apply?</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Join our construction team and help build amazing projects that make a difference.
                </p>
                <Button size="lg" className="w-full mb-4">
                  Apply Now
                </Button>
                <Button variant="outline" size="lg" className="w-full" asChild>
                  <Link href="/contact">
                    Ask Questions
                  </Link>
                </Button>
              </Card>
            </motion.div>

            {/* Company Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6 mvad-glass border-0">
                <h3 className="text-xl font-bold mb-6">Why MVAD Construction?</h3>
                <div className="space-y-4">
                  {companyHighlights.map((highlight, index) => {
                    const Icon = highlight.icon;
                    return (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-mvad-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-mvad-orange" />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{highlight.title}</h4>
                          <p className="text-sm text-muted-foreground">{highlight.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6 mvad-glass border-0">
                <h3 className="text-xl font-bold mb-4">Questions?</h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  Have questions about this role or our construction team? We're here to help.
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>HR Department:</strong> hr@mvad.com</p>
                  <p><strong>Construction Lead:</strong> construction@mvad.com</p>
                  <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}