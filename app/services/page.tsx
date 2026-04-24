"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Briefcase,
  Building,
  Calendar,
  Code,
  Home,
  Factory,
  Clock,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetAllServicesQuery } from "@/lib/redux/services/serviceApi";

// Icon mapping for API data
const iconMap: Record<string, any> = {
  "Briefcase": Briefcase,
  "Building": Building,
  "Calendar": Calendar,
  "Code": Code,
  "Home": Home,
  "Factory": Factory
};

// Color mapping for service cards
const colorMap: Record<string, string> = {
  "business-consulting": "from-blue-500 to-indigo-600",
  "construction": "from-orange-500 to-red-600",
  "event-management": "from-purple-500 to-pink-600",
  "software-development": "from-green-500 to-teal-600",
  "home-amc": "from-cyan-500 to-blue-600",
  "industrial-amc": "from-gray-500 to-slate-600"
};

const services = [
  {
    icon: Briefcase,
    title: "Business Consulting",
    description: "Strategic planning, business optimization, and growth strategies tailored to your industry.",
    features: [
      "Strategic Planning & Analysis",
      "Business Process Optimization",
      "Market Research & Competitive Analysis",
      "Financial Planning & Forecasting",
      "Change Management Consulting"
    ],
    href: "/services/business-consulting",
    image: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    color: "from-blue-500 to-indigo-600"
  },
  {
    icon: Building,
    title: "Construction Services",
    description: "Professional construction management from planning to completion with quality assurance.",
    features: [
      "Project Planning & Design",
      "Construction Management",
      "Quality Control & Safety",
      "Timeline & Budget Management",
      "Post-Construction Support"
    ],
    href: "/services/construction",
    image: "https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    color: "from-orange-500 to-red-600"
  },
  {
    icon: Calendar,
    title: "Event Management",
    description: "Complete event planning and execution services for corporate and private events.",
    features: [
      "Event Planning & Coordination",
      "Venue Selection & Setup",
      "Vendor Management",
      "Audio/Visual Production",
      "On-site Event Management"
    ],
    href: "/services/event-management",
    image: "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    color: "from-purple-500 to-pink-600"
  },
  {
    icon: Code,
    title: "Software & Web Development",
    description: "Custom software solutions, web applications, and digital transformation services.",
    features: [
      "Custom Software Development",
      "Web Application Development",
      "Mobile App Development",
      "E-commerce Solutions",
      "System Integration & APIs"
    ],
    href: "/services/software-development",
    image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    color: "from-green-500 to-teal-600"
  },
  {
    icon: Home,
    title: "Home AMC Services",
    description: "Comprehensive annual maintenance contracts for residential properties and facilities.",
    features: [
      "Preventive Maintenance",
      "24/7 Emergency Support",
      "Electrical & Plumbing Services",
      "HVAC Maintenance",
      "Regular Inspection & Reports"
    ],
    href: "/services/home-amc",
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    color: "from-cyan-500 to-blue-600"
  },
  {
    icon: Factory,
    title: "Industrial AMC Services",
    description: "Specialized maintenance contracts for industrial equipment and manufacturing facilities.",
    features: [
      "Equipment Maintenance",
      "Predictive Analytics",
      "Compliance & Safety Audits",
      "Spare Parts Management",
      "Technical Support & Training"
    ],
    href: "/services/industrial-amc",
    image: "https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    color: "from-gray-500 to-slate-600"
  }
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Analysis",
    description: "We start by understanding your needs, goals, and current challenges through detailed consultations."
  },
  {
    step: "02",
    title: "Strategy & Planning",
    description: "Our experts develop a comprehensive strategy and detailed project plan tailored to your requirements."
  },
  {
    step: "03",
    title: "Implementation",
    description: "We execute the plan with precision, maintaining regular communication and quality checkpoints."
  },
  {
    step: "04",
    title: "Delivery & Support",
    description: "Project completion with thorough testing, training, and ongoing support to ensure your success."
  }
];

const whyChooseUs = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Industry professionals with proven track records"
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "98% of our projects delivered on schedule"
  },
  {
    icon: CheckCircle,
    title: "Quality Assurance",
    description: "Rigorous quality control at every project phase"
  },
  {
    icon: ArrowRight,
    title: "End-to-End Solutions",
    description: "Complete project management from start to finish"
  }
];

export default function ServicesPage() {
  const { data: servicesData, isLoading, error } = useGetAllServicesQuery({ isActive: true });
  const apiServices = servicesData?.data?.data || [];

  // Transform API services to match component structure
  const transformedApiServices = apiServices.map((service: any) => ({
    ...service,
    icon: iconMap[service.icon || "Briefcase"] || Briefcase,
    href: `/services/${service.slug}`,
    color: service.colorClass || colorMap[service.slug] || "from-blue-500 to-indigo-600",
    description: service.shortDescription || service.description
  }));

  // Use API data if available, otherwise fall back to hardcoded data
  const displayServices = transformedApiServices.length > 0 ? transformedApiServices : services;

  if (isLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-blue mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading services...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <Badge variant="outline" className="mb-4">Our Services</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive <span className="gradient-text">Solutions</span> for Every Need
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From strategic consulting to technical implementation, MVAD provides integrated 
            solutions that drive your business forward. Whatever your challenge, we have 
            the expertise to deliver results.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {displayServices.map((service: any, index: number) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service._id || service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full overflow-hidden glass border-0 hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    {service.image && (
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                      />
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-60`} />
                    <div className="absolute top-4 left-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-8">
                    <CardTitle className="text-2xl mb-4">{service.title}</CardTitle>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {service.features && service.features.length > 0 && (
                      <div className="space-y-3 mb-6">
                        {service.features.map((feature: string, featureIndex: number) => (
                          <div key={featureIndex} className="flex items-center space-x-3">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <Button asChild className="w-full">
                      <Link href={service.href}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Our Process</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              How We Deliver Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our proven 4-step process ensures successful project delivery from 
              initial consultation to final implementation and beyond.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Card className="p-6 text-center h-full glass border-0">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </Card>
                
                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border transform -translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Why Choose MVAD</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine industry expertise with innovative solutions to deliver 
              exceptional results that exceed expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full glass border-0">
                    <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-12 text-center glass border-0 hero-gradient">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your project requirements and create a customized solution 
              that drives your business forward. Get your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/recent-work">
                  View Our Portfolio
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}