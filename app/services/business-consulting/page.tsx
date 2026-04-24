"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Target,
  BarChart3,
  Users,
  Lightbulb,
  Shield,
  Clock,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetBusinessConsultingQuery } from "@/lib/redux/services/businessConsultingApi";

// Icon mapping for dynamic rendering
const iconMap: Record<string, any> = {
  'Target': Target,
  'BarChart3': BarChart3,
  'TrendingUp': TrendingUp,
  'Users': Users,
  'Lightbulb': Lightbulb,
  'Shield': Shield,
  'Clock': Clock,
  'Award': Award,
  'CheckCircle': CheckCircle,
};

const oldServices = [
  {
    icon: Target,
    title: "Strategic Planning",
    description: "Develop comprehensive business strategies aligned with your goals and market opportunities.",
    features: ["Market Analysis", "Competitive Research", "SWOT Analysis", "Strategic Roadmaps"]
  },
  {
    icon: BarChart3,
    title: "Business Optimization",
    description: "Streamline operations and improve efficiency to maximize profitability and growth.",
    features: ["Process Improvement", "Cost Reduction", "Performance Metrics", "Workflow Optimization"]
  },
  {
    icon: TrendingUp,
    title: "Growth Strategy",
    description: "Identify and capitalize on growth opportunities to scale your business effectively.",
    features: ["Market Expansion", "Product Development", "Revenue Growth", "Scaling Strategies"]
  },
  {
    icon: Users,
    title: "Change Management",
    description: "Guide your organization through transitions and transformations smoothly.",
    features: ["Organizational Change", "Team Development", "Culture Transformation", "Leadership Coaching"]
  }
];

const process = [
  {
    step: "01",
    title: "Assessment & Analysis",
    description: "Comprehensive evaluation of your current business situation, challenges, and opportunities."
  },
  {
    step: "02",
    title: "Strategy Development",
    description: "Create customized strategies and action plans tailored to your specific needs and goals."
  },
  {
    step: "03",
    title: "Implementation Support",
    description: "Guide you through the implementation process with hands-on support and expertise."
  },
  {
    step: "04",
    title: "Monitoring & Optimization",
    description: "Track progress, measure results, and continuously optimize strategies for maximum impact."
  }
];

const benefits = [
  {
    icon: Lightbulb,
    title: "Expert Insights",
    description: "Leverage our deep industry knowledge and proven methodologies"
  },
  {
    icon: Clock,
    title: "Faster Results",
    description: "Accelerate your business transformation with our efficient approach"
  },
  {
    icon: Shield,
    title: "Risk Mitigation",
    description: "Identify and address potential risks before they impact your business"
  },
  {
    icon: Award,
    title: "Proven Success",
    description: "Track record of helping businesses achieve significant growth"
  }
];

const caseStudies = [
  {
    title: "Tech Startup Growth",
    description: "Helped a SaaS startup scale from $1M to $10M ARR in 18 months through strategic planning and market expansion",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    results: ["900% Revenue Growth", "50+ New Clients", "3 New Markets"],
    industry: "Technology"
  },
  {
    title: "Manufacturing Optimization",
    description: "Streamlined operations for a manufacturing company, reducing costs by 30% while improving quality and efficiency",
    image: "https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    results: ["30% Cost Reduction", "25% Efficiency Gain", "Zero Defects"],
    industry: "Manufacturing"
  },
  {
    title: "Retail Chain Expansion",
    description: "Guided a regional retail chain through successful expansion into 5 new states with optimized operations",
    image: "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    results: ["15 New Locations", "200% Market Reach", "$5M Revenue Increase"],
    industry: "Retail"
  }
];

const industries = [
  "Technology & Software",
  "Manufacturing",
  "Healthcare",
  "Financial Services",
  "Retail & E-commerce",
  "Professional Services",
  "Real Estate",
  "Non-Profit Organizations"
];

export default function BusinessConsultingPage() {
  const { data, isLoading } = useGetBusinessConsultingQuery({});
  const businessConsulting = data?.data?.businessConsulting;

  // Sort by order field (create copies to avoid mutating Redux state)
  const services = businessConsulting?.services ? [...businessConsulting.services].sort((a: any, b: any) => a.order - b.order) : [];
  const process = businessConsulting?.process ? [...businessConsulting.process].sort((a: any, b: any) => a.order - b.order) : [];
  const benefits = businessConsulting?.benefits ? [...businessConsulting.benefits].sort((a: any, b: any) => a.order - b.order) : [];
  const industries = businessConsulting?.industries ? [...businessConsulting.industries].sort((a: any, b: any) => a.order - b.order) : [];
  const caseStudies = businessConsulting?.caseStudies ? [...businessConsulting.caseStudies].sort((a: any, b: any) => a.order - b.order) : [];

  return (
    <div className="py-20">
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-blue"></div>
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
              <Badge variant="outline" className="mb-4">{businessConsulting?.heroSection?.subtitle || 'Business Consulting'}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                {businessConsulting?.heroSection?.title || 'Strategic Business Consulting'}
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {businessConsulting?.heroSection?.description || 'Transform your business with expert strategic guidance. We help companies optimize operations, accelerate growth, and navigate complex challenges with proven methodologies and industry expertise.'}
              </p>
            </motion.div>

            {/* Services */}
            {services.length > 0 && (
              <div className="grid md:grid-cols-2 gap-8 mb-20">
                {services.map((service: any, index: number) => {
                  const Icon = iconMap[service.icon] || Target;
                  return (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full p-8 mvad-glass border-0 mvad-card-hover">
                        <div className="w-16 h-16 bg-mvad-blue/10 rounded-2xl flex items-center justify-center mb-6">
                          <Icon className="h-8 w-8 text-mvad-blue" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="space-y-2">
                          {service.features.map((feature: any, featureIndex: any) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-mvad-blue" />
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

            {/* Process */}
            {process.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4">Our Consulting Process</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    We follow a structured approach to ensure maximum impact and sustainable results.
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
                  <h2 className="text-3xl font-bold mb-4">Why Choose Our Consulting Services?</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    We combine deep expertise with practical experience to deliver measurable results.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {benefits.map((benefit: any, index: number) => {
                    const Icon = iconMap[benefit.icon] || Clock;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="p-6 text-center h-full mvad-glass border-0">
                          <div className="w-16 h-16 bg-mvad-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Icon className="h-8 w-8 text-mvad-green" />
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

            {/* Industries */}
            {industries.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Our consulting expertise spans across multiple industries and business sectors.
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {industries.map((industry: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="p-4 text-center mvad-glass border-0 mvad-card-hover">
                        <div className="font-medium text-sm">{industry.name}</div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Case Studies */}
            {caseStudies.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-20"
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    See how we've helped businesses achieve remarkable transformations and growth.
                  </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                  {caseStudies.map((study: any, index: number) => (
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
                            src={study.image}
                            alt={study.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary">{study.industry}</Badge>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold mb-3">{study.title}</h3>
                          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                            {study.description}
                          </p>
                          <div className="space-y-2">
                            {study.results.map((result: any, resultIndex: any) => (
                              <div key={resultIndex} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-mvad-green" />
                                <span className="text-sm font-medium text-mvad-green">{result}</span>
                              </div>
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
              <Card className="p-12 mvad-glass border-0">
                <h2 className="text-3xl font-bold mb-4">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Let's discuss your business challenges and opportunities. Get a free consultation
                  and discover how our strategic guidance can accelerate your success.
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
                      View Case Studies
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