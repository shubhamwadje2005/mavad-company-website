"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ExternalLink,
  Calendar,
  MapPin,
  Users,
  Award,
  TrendingUp,
  Building,
  Code,
  Briefcase,
  Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetAllProjectsQuery } from "@/lib/redux/services/projectApi";

const projects = [
  {
    id: 1,
    title: "TechCorp Digital Transformation",
    category: "Business Consulting",
    client: "TechCorp Industries",
    duration: "8 months",
    location: "San Francisco, CA",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    description: "Complete digital transformation initiative that modernized operations and increased efficiency by 40%.",
    results: [
      "40% increase in operational efficiency",
      "60% reduction in manual processes",
      "$2M annual cost savings",
      "98% employee adoption rate"
    ],
    technologies: ["Process Automation", "Data Analytics", "Change Management"],
    icon: Briefcase,
    color: "text-mvad-blue"
  },
  {
    id: 2,
    title: "Modern Office Complex",
    category: "Construction",
    client: "Metro Development Group",
    duration: "18 months",
    location: "New York, NY",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    description: "50,000 sq ft LEED-certified office building with sustainable design and smart building technology.",
    results: [
      "LEED Gold certification achieved",
      "30% energy efficiency improvement",
      "On-time delivery",
      "Zero safety incidents"
    ],
    technologies: ["Sustainable Construction", "Smart Building Tech", "Green Materials"],
    icon: Building,
    color: "text-mvad-orange"
  },
  {
    id: 3,
    title: "E-commerce Platform Development",
    category: "Software Development",
    client: "RetailMax Solutions",
    duration: "6 months",
    location: "Austin, TX",
    image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    description: "Custom e-commerce platform with advanced inventory management and AI-powered recommendations.",
    results: [
      "300% increase in online sales",
      "50% reduction in cart abandonment",
      "99.9% uptime achieved",
      "Mobile-first responsive design"
    ],
    technologies: ["React", "Node.js", "AI/ML", "Cloud Infrastructure"],
    icon: Code,
    color: "text-mvad-green"
  },
  {
    id: 4,
    title: "Annual Tech Conference 2024",
    category: "Event Management",
    client: "Innovation Summit",
    duration: "4 months planning",
    location: "Las Vegas, NV",
    image: "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    description: "Large-scale technology conference with 5,000+ attendees, featuring keynote speakers and exhibitions.",
    results: [
      "5,200 attendees from 40 countries",
      "98% attendee satisfaction rate",
      "150+ exhibitors",
      "Zero technical issues"
    ],
    technologies: ["Event Tech", "Live Streaming", "Mobile App", "Registration System"],
    icon: Users,
    color: "text-mvad-purple"
  },
  {
    id: 5,
    title: "Luxury Residential Complex AMC",
    category: "Home AMC",
    client: "Prestige Living Communities",
    duration: "Ongoing (2 years)",
    location: "Miami, FL",
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    description: "Comprehensive maintenance services for 200-unit luxury residential complex with premium amenities.",
    results: [
      "99.5% uptime for all systems",
      "25% reduction in maintenance costs",
      "95% resident satisfaction",
      "Zero emergency incidents"
    ],
    technologies: ["Preventive Maintenance", "Smart Monitoring", "Mobile App", "24/7 Support"],
    icon: Home,
    color: "text-mvad-teal"
  },
  {
    id: 6,
    title: "Manufacturing Plant Optimization",
    category: "Industrial AMC",
    client: "Advanced Manufacturing Inc.",
    duration: "12 months",
    location: "Detroit, MI",
    image: "https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    description: "Complete overhaul of maintenance processes and implementation of predictive maintenance systems.",
    results: [
      "45% reduction in unplanned downtime",
      "30% increase in equipment lifespan",
      "$1.5M annual savings",
      "ISO certification achieved"
    ],
    technologies: ["Predictive Analytics", "IoT Sensors", "CMMS", "Condition Monitoring"],
    icon: Award,
    color: "text-gray-600"
  }
];

const stats = [
  { value: "500+", label: "Projects Completed", icon: Award },
  { value: "98%", label: "Client Satisfaction", icon: Users },
  { value: "$50M+", label: "Value Delivered", icon: TrendingUp },
  { value: "15+", label: "Industries Served", icon: Building }
];

const categories = [
  { name: "All Projects", count: projects.length },
  { name: "Business Consulting", count: projects.filter(p => p.category === "Business Consulting").length },
  { name: "Construction", count: projects.filter(p => p.category === "Construction").length },
  { name: "Software Development", count: projects.filter(p => p.category === "Software Development").length },
  { name: "Event Management", count: projects.filter(p => p.category === "Event Management").length },
  { name: "AMC Services", count: projects.filter(p => p.category.includes("AMC")).length }
];

export default function RecentWorkPage() {
  const { data: projectsData, isLoading, error } = useGetAllProjectsQuery({ isActive: true });
  const apiProjects = projectsData?.data?.data || [];

  // Use API data if available, otherwise fall back to hardcoded data
  const displayProjects = apiProjects.length > 0 ? apiProjects : projects;

  // Calculate categories based on displayed projects
  const dynamicCategories = [
    { name: "All Projects", count: displayProjects.length },
    { name: "Business Consulting", count: displayProjects.filter((p: any) => p.category === "Business Consulting").length },
    { name: "Construction", count: displayProjects.filter((p: any) => p.category === "Construction").length },
    { name: "Software Development", count: displayProjects.filter((p: any) => p.category === "Software Development").length },
    { name: "Event Management", count: displayProjects.filter((p: any) => p.category === "Event Management").length },
    { name: "AMC Services", count: displayProjects.filter((p: any) => p.category?.includes("AMC")).length }
  ];

  if (isLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-blue mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading projects...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {dynamicCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Badge 
                  variant={index === 0 ? "default" : "outline"} 
                  className="px-4 py-2 cursor-pointer hover:bg-primary/10 transition-colors"
                >
                  {category.name} ({category.count})
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {displayProjects.map((project: any, index: number) => {
            const Icon = project.icon || Briefcase;
            return (
              <motion.div
                key={project._id || project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden mvad-glass border-0 mvad-card-hover h-full">
                  <div className="relative h-64">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className={`w-10 h-10 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center`}>
                        <Icon className={`h-5 w-5 ${project.color}`} />
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-8">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-muted-foreground">
                      {project.client && (
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          {project.client}
                        </div>
                      )}
                      {(project.duration || project.completedDate) && (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {project.duration || new Date(project.completedDate).toLocaleDateString()}
                        </div>
                      )}
                      {project.location && (
                        <div className="flex items-center gap-2 col-span-2">
                          <MapPin className="h-4 w-4" />
                          {project.location}
                        </div>
                      )}
                    </div>

                    {project.results && project.results.length > 0 && (
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">Key Results:</h4>
                        <div className="grid grid-cols-1 gap-2">
                          {project.results.map((result: string, resultIndex: number) => (
                            <div key={resultIndex} className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-mvad-green rounded-full" />
                              <span className="text-sm text-muted-foreground">{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.technologies && project.technologies.length > 0 && (
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech: string, techIndex: number) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" className="flex-1">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                      <Button size="sm" asChild>
                        <Link href="/contact">
                          Similar Project
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="p-12 mvad-glass border-0 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="text-4xl text-mvad-blue mb-6">"</div>
              <blockquote className="text-xl italic text-muted-foreground mb-6 leading-relaxed">
                MVAD's integrated approach saved us months of coordination and delivered 
                exceptional results. Their team's expertise across multiple disciplines 
                made them the perfect partner for our complex project requirements.
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <Image
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop&crop=face"
                  alt="Client"
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div className="text-left">
                  <div className="font-semibold">Sarah Johnson</div>
                  <div className="text-sm text-muted-foreground">CEO, TechCorp Industries</div>
                </div>
              </div>
            </div>
          </Card>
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
              Ready to Create Your Success Story?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our growing list of satisfied clients. Let's discuss your project 
              and create a solution that exceeds your expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">
                  Explore Services
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}