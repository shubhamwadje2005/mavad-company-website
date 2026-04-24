"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Code,
  Smartphone,
  Globe,
  Database,
  Cloud,
  Shield,
  Zap,
  Users,
  Megaphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetSoftwareDevelopmentQuery } from "@/lib/redux/services/softwareDevelopmentApi";

// Icon mapping for dynamic rendering
const iconMap: Record<string, any> = {
  'Globe': Globe,
  'Smartphone': Smartphone,
  'Database': Database,
  'Cloud': Cloud,
  'Megaphone': Megaphone,
  'Code': Code,
  'Zap': Zap,
  'Shield': Shield,
  'Users': Users,
  'CheckCircle': CheckCircle,
};

const oldServices = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive websites and web applications built with cutting-edge technologies.",
    features: ["React & Next.js", "Node.js Backend", "Responsive Design", "SEO Optimization"]
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    features: ["React Native", "Flutter", "Native iOS/Android", "App Store Deployment"]
  },
  {
    icon: Database,
    title: "Custom Software",
    description: "Tailored software solutions designed specifically for your business needs.",
    features: ["Custom Architecture", "Scalable Solutions", "Integration Ready", "Maintenance Support"]
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Cloud-native applications and migration services for scalability and reliability.",
    features: ["AWS/Azure/GCP", "Microservices", "Auto-scaling", "DevOps Integration"]
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Boost your brand visibility and reach your audience with targeted digital strategies.",
    features: [
      "SEO & SEM",
      "Social Media Marketing",
      "Content Strategy",
      "Email Marketing",
    ],
  },
  {
    icon: Code,
    title: "Software Development",
    description:
      "End-to-end software development services tailored to your business goals.",
    features: [
      "Full-stack Development",
      "Enterprise Applications",
      "System Integration",
      "Ongoing Support",
    ],
  },
];

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "TypeScript", category: "Language" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "React Native", category: "Mobile" },
  { name: "Flutter", category: "Mobile" },
  { name: "GraphQL", category: "API" }
];

const process = [
  {
    step: "01",
    title: "Discovery & Planning",
    description: "We analyze your requirements, define project scope, and create a detailed development roadmap."
  },
  {
    step: "02",
    title: "Design & Architecture",
    description: "Our team designs the user experience and technical architecture for optimal performance."
  },
  {
    step: "03",
    title: "Development & Testing",
    description: "Agile development with continuous testing, code reviews, and quality assurance."
  },
  {
    step: "04",
    title: "Deployment & Support",
    description: "Seamless deployment with ongoing maintenance, updates, and technical support."
  }
];

const benefits = [
  {
    icon: Zap,
    title: "Fast Development",
    description: "Agile methodology ensures rapid delivery without compromising quality"
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Built with security best practices and robust architecture"
  },
  {
    icon: Users,
    title: "User-Centric Design",
    description: "Intuitive interfaces designed for optimal user experience"
  },
  {
    icon: Code,
    title: "Clean Code",
    description: "Maintainable, scalable code following industry standards"
  }
];

const projects = [
  {
    title: "E-commerce Platform",
    description: "Full-featured online store with payment integration and inventory management",
    image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    tech: ["React", "Node.js", "PostgreSQL"]
  },
  {
    title: "Mobile Banking App",
    description: "Secure mobile banking application with biometric authentication",
    image: "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    tech: ["React Native", "Node.js", "MongoDB"]
  },
  {
    title: "Project Management Tool",
    description: "Collaborative project management platform with real-time updates",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    tech: ["Next.js", "Python", "PostgreSQL"]
  }
];

export default function SoftwareDevelopmentPage() {
  const { data, isLoading } = useGetSoftwareDevelopmentQuery();
  const softwareDev = data?.data?.softwareDevelopment;

  // Sort by order field (create copies to avoid mutating Redux state)
  const services = softwareDev?.services ? [...softwareDev.services].sort((a: any, b: any) => a.order - b.order) : [];
  const technologies = softwareDev?.technologies ? [...softwareDev.technologies].sort((a: any, b: any) => a.order - b.order) : [];
  const process = softwareDev?.process ? [...softwareDev.process].sort((a: any, b: any) => a.order - b.order) : [];
  const benefits = softwareDev?.benefits ? [...softwareDev.benefits].sort((a: any, b: any) => a.order - b.order) : [];
  const projects = softwareDev?.projects ? [...softwareDev.projects].sort((a: any, b: any) => a.order - b.order) : [];

  return (
    <div className="py-20">
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      ) : (
        <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <Badge variant="outline" className="mb-4">
            {softwareDev?.heroSection?.subtitle || 'Software Development'}
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {softwareDev?.heroSection?.title || 'Custom Software Solutions'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {softwareDev?.heroSection?.description || 'Transform your business with cutting-edge software solutions. From web applications to mobile apps, we build scalable, secure, and user-friendly software that drives growth.'}
          </p>
        </motion.div>

        {/* Services */}
        {services.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {services.map((service: any, index: number) => {
              const Icon = iconMap[service.icon] || Code;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full p-8 mvad-glass border-0 mvad-card-hover">
                    <div className="w-16 h-16 bg-mvad-green/10 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-mvad-green" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {service.features?.map((feature: string, featureIndex: number) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-mvad-green" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Technologies */}
        {technologies.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Technologies We Use</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We work with modern, proven technologies to build robust and scalable solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {technologies.map((tech: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="p-4 text-center mvad-glass border-0 mvad-card-hover">
                    <div className="font-semibold mb-1">{tech.name}</div>
                    <div className="text-xs text-muted-foreground">{tech.category}</div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Process */}
        {process.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Development Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We follow a proven development methodology to ensure successful project delivery.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((step: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full mvad-glass border-0">
                    <div className="w-16 h-16 bg-mvad-blue text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                      {step.step}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Benefits */}
        {benefits.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Development Services?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We combine technical expertise with business understanding to deliver exceptional results.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit: any, index: number) => {
                const Icon = iconMap[benefit.icon] || Code;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-6 text-center h-full mvad-glass border-0">
                      <div className="w-16 h-16 bg-mvad-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8 text-mvad-purple" />
                      </div>
                      <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Featured Projects */}
        {projects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Take a look at some of our recent software development projects.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {projects.map((project: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden mvad-glass border-0 mvad-card-hover">
                    <div className="relative h-48">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack?.map((tech: string, techIndex: number) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-12 mvad-glass border-0 circuit-bg">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Build Your Software Solution?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your project requirements and create a custom software solution
              that drives your business forward. Get your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/recent-work">
                  View Portfolio
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
      </>
      )}
    </div>
  );
}