"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Clock,
  DollarSign,
  Users,
  TrendingUp,
  Heart,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetAllContentQuery } from "@/lib/redux/services/contentApi";
import { useGetAllJobsQuery } from "@/lib/redux/services/jobApi";

const openPositions = [
  {
    title: "Senior Business Consultant",
    department: "Consulting",
    location: "New York, NY",
    type: "Full-time",
    salary: "$80,000 - $120,000",
    description: "Lead strategic consulting projects and help businesses transform their operations.",
    requirements: ["5+ years consulting experience", "MBA preferred", "Strong analytical skills"],
    href: "/careers/business-consultant"
  },
  {
    title: "Construction Project Manager",
    department: "Construction",
    location: "Multiple Locations",
    type: "Full-time",
    salary: "$70,000 - $100,000",
    description: "Oversee construction projects from planning to completion, ensuring quality and timeline adherence.",
    requirements: ["PMP certification", "5+ years construction experience", "Strong leadership skills"],
    href: "/careers/construction"
  },
  {
    title: "Full Stack Developer",
    department: "Technology",
    location: "Remote/Hybrid",
    type: "Full-time",
    salary: "$90,000 - $130,000",
    description: "Build modern web applications and software solutions for our diverse client base.",
    requirements: ["React/Next.js expertise", "Node.js experience", "3+ years development experience"],
    href: "/careers/software-developer"
  },
  {
    title: "Event Coordinator",
    department: "Events",
    location: "Los Angeles, CA",
    type: "Full-time",
    salary: "$45,000 - $65,000",
    description: "Plan and execute memorable events for corporate and private clients.",
    requirements: ["Event planning experience", "Excellent communication", "Detail-oriented"],
    href: "/careers/event-coordinator"
  },
  {
    title: "AMC Service Technician",
    department: "Maintenance",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$50,000 - $70,000",
    description: "Provide maintenance and support services for residential and commercial properties.",
    requirements: ["Technical certification", "2+ years experience", "Problem-solving skills"],
    href: "/careers/amc-technician"
  }
];

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive health insurance, dental, vision, and wellness programs"
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Professional development opportunities, training, and clear advancement paths"
  },
  {
    icon: DollarSign,
    title: "Competitive Pay",
    description: "Market-competitive salaries, performance bonuses, and profit sharing"
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    description: "Flexible schedules, remote work options, and generous PTO policy"
  },
  {
    icon: Users,
    title: "Great Team",
    description: "Collaborative culture, team events, and supportive work environment"
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Employee recognition programs, awards, and celebration of achievements"
  }
];

const values = [
  {
    title: "Innovation",
    description: "We embrace new ideas and creative solutions to deliver better results for our clients."
  },
  {
    title: "Excellence",
    description: "We strive for the highest quality in everything we do, from client service to project delivery."
  },
  {
    title: "Integrity",
    description: "We conduct business with honesty, transparency, and ethical practices."
  },
  {
    title: "Collaboration",
    description: "We believe in the power of teamwork and building strong relationships."
  }
];

export default function CareersPage() {
  const { data: pageData } = useGetAllContentQuery({ pageName: 'careers' });
  const { data: jobsData } = useGetAllJobsQuery({});

  // Get hero content
  const heroData = pageData?.data?.data?.find((item: any) => item.sectionName === 'hero')?.content || {
    badge: 'Careers',
    title: 'Join Our Amazing Team',
    description: "Be part of a dynamic team that's transforming businesses and building the future. At MVAD, we believe in empowering our people to do their best work while making a real impact."
  };

  // Get values
  const apiValues = pageData?.data?.data?.filter((item: any) => item.sectionName === 'values').map((item: any) => item.content) || [];
  const displayValues = apiValues.length > 0 ? apiValues : values;

  // Get benefits
  const apiBenefits = pageData?.data?.data?.filter((item: any) => item.sectionName === 'benefits').map((item: any) => item.content) || [];
  const displayBenefits = apiBenefits.length > 0 ? apiBenefits : benefits;

  // Get active jobs
  const activeJobs = jobsData?.data?.data?.filter((job: any) => job.isActive) || [];
  const displayJobs = activeJobs.length > 0 ? activeJobs : openPositions;

  const getIconComponent = (iconName: string) => {
    const icons: any = { Heart, TrendingUp, DollarSign, Clock, Users, Award };
    return icons[iconName] || Heart;
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <Badge variant="outline" className="mb-4">{heroData.badge}</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {heroData.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {heroData.description}
          </p>
        </motion.div>

        {/* Company Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape our company culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayValues.map((value: any, index: any) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center p-6 h-full mvad-glass border-0">
                  <h3 className="text-xl font-semibold mb-3 text-mvad-blue">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Work With Us?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer competitive benefits and a supportive environment where you can thrive.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayBenefits.map((benefit: any, index: any) => {
              const Icon = typeof benefit.icon === 'string' ? getIconComponent(benefit.icon) : benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full mvad-glass border-0 mvad-card-hover">
                    <div className="w-12 h-12 bg-mvad-green/10 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-mvad-green" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Open Positions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our current job openings and find the perfect role for your skills and career goals.
            </p>
          </div>

          <div className="space-y-6">
            {displayJobs.map((position: any, index: any) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 mvad-glass border-0 mvad-card-hover">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl font-semibold">{position.title}</h3>
                        <Badge variant="secondary">{position.department}</Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {position.type}
                        </div>
                        {position.salary && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {position.salary}
                          </div>
                        )}
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {position.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {(position.requirements || []).map((req: string, reqIndex: number) => (
                          <Badge key={reqIndex} variant="outline" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <Button asChild size="lg">
                        <Link href={position.href || `/careers/${position.slug}`}>
                          Apply Now
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-12 mvad-glass border-0">
            <h2 className="text-3xl font-bold mb-4">
              Don't See the Right Role?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals to join our team.
              Send us your resume and let us know how you'd like to contribute to MVAD's success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Send Your Resume
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">
                  Learn About Us
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}