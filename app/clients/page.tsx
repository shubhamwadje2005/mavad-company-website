"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  Quote,
  Building,
  Users,
  TrendingUp,
  Award,
  Globe,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetAllClientsQuery } from "@/lib/redux/services/clientApi";

const clients = [
  {
    name: "TechCorp Industries",
    logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
    industry: "Technology",
    project: "Digital Transformation",
    testimonial: "MVAD transformed our entire business operations. Their integrated approach saved us months of coordination.",
    contact: "Sarah Johnson, CEO",
    results: "40% efficiency increase, $2M annual savings"
  },
  {
    name: "Metro Development Group",
    logo: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
    industry: "Real Estate",
    project: "Office Complex Construction",
    testimonial: "Professional team that delivered our 50,000 sq ft office building on time and within budget.",
    contact: "Michael Chen, Project Director",
    results: "LEED Gold certification, Zero safety incidents"
  },
  {
    name: "RetailMax Solutions",
    logo: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
    industry: "E-commerce",
    project: "Platform Development",
    testimonial: "Our new e-commerce platform exceeded all expectations. Sales increased by 300% in the first quarter.",
    contact: "Emily Rodriguez, CTO",
    results: "300% sales increase, 99.9% uptime"
  },
  {
    name: "Innovation Summit",
    logo: "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
    industry: "Events",
    project: "Annual Tech Conference",
    testimonial: "Flawless execution of our 5,000+ attendee conference. Every detail was perfectly managed.",
    contact: "David Park, Event Director",
    results: "5,200 attendees, 98% satisfaction rate"
  },
  {
    name: "Prestige Living Communities",
    logo: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
    industry: "Real Estate",
    project: "Residential AMC",
    testimonial: "Two years of exceptional maintenance services. Our residents are extremely satisfied.",
    contact: "Lisa Wang, Property Manager",
    results: "99.5% uptime, 95% resident satisfaction"
  },
  {
    name: "Advanced Manufacturing Inc.",
    logo: "https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop",
    industry: "Manufacturing",
    project: "Industrial AMC",
    testimonial: "Their predictive maintenance system revolutionized our operations and saved us millions.",
    contact: "Robert Kim, Operations Manager",
    results: "45% downtime reduction, $1.5M savings"
  }
];

const industries = [
  { name: "Technology", count: 45, icon: Globe },
  { name: "Manufacturing", count: 38, icon: Building },
  { name: "Healthcare", count: 32, icon: Heart },
  { name: "Real Estate", count: 28, icon: Building },
  { name: "Financial Services", count: 25, icon: TrendingUp },
  { name: "Retail & E-commerce", count: 22, icon: Users }
];

const stats = [
  { value: "500+", label: "Happy Clients", icon: Users },
  { value: "98%", label: "Client Retention", icon: Heart },
  { value: "4.9/5", label: "Average Rating", icon: Star },
  { value: "15+", label: "Industries", icon: Building }
];

const testimonials = [
  {
    quote: "MVAD's team became an extension of our company. Their expertise and dedication were instrument success.",
    author: "Jennifer Martinez",
    position: "VP of Operations",
    company: "Global Logistics Corp",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop&crop=face",
    rating: 5
  },
  {
    quote: "From idea to completion, MVAD delivered exactly what they promised. Exceptional service and results.",
    author: "Thomas Anderson",
    position: "Founder & CEO",
    company: "StartupTech Solutions",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop&crop=face",
    rating: 5
  },
  {
    quote: "Working with MVAD was a game-changer for our business. They understood our vision and made it reality.",
    author: "Maria Gonzalez",
    position: "Director of Strategy",
    company: "Future Enterprises",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop&crop=face",
    rating: 5
  }
];

export default function ClientsPage() {
  const { data: clientsData, isLoading, error } = useGetAllClientsQuery({ isActive: true });
  const apiClients = clientsData?.data?.data || [];

  // Use API data if available, otherwise fall back to hardcoded data
  const displayClients = apiClients.length > 0 ? apiClients : clients;

  if (isLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-blue mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading clients...</p>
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
          <Badge variant="outline" className="mb-4">Our Clients</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Trusted by <span className="mvad-gradient-text">Industry</span> Leaders
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're proud to work with amazing companies across various industries.
            From startups to Fortune 500 companies, our clients trust us to deliver
            exceptional results that drive their business forward.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Card className="p-6 mvad-glass border-0">
                  <div className="w-12 h-12 bg-mvad-blue/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-mvad-blue" />
                  </div>
                  <div className="text-3xl font-bold text-mvad-blue mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Industries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our expertise spans across multiple industries, helping businesses of all sizes achieve their goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 mvad-glass border-0 mvad-card-hover">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-mvad-green/10 rounded-xl flex items-center justify-center">
                          <Icon className="h-6 w-6 text-mvad-green" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{industry.name}</h3>
                          <p className="text-sm text-muted-foreground">{industry.count} clients</p>
                        </div>
                      </div>
                      <Badge variant="outline">{industry.count}</Badge>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Clients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Client Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how we've helped our clients achieve remarkable results across different projects and industries.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {displayClients.map((client: any, index: number) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 mvad-glass border-0 mvad-card-hover h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-1">{client.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="text-xs">{client.industry}</Badge>
                        <Badge variant="outline" className="text-xs">{client.project}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Quote className="h-5 w-5 text-mvad-blue mt-1 flex-shrink-0" />
                      <p className="text-muted-foreground italic leading-relaxed">
                        "{client.testimonial}"
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      — {client.contact}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-sm">
                      <span className="font-semibold text-mvad-green">Key Results: </span>
                      <span className="text-muted-foreground">{client.results}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with MVAD.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 mvad-glass border-0 mvad-card-hover h-full">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <blockquote className="text-muted-foreground italic mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.author}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.position}
                      </div>
                      <div className="text-sm text-mvad-blue">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div> */}

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trusted by Leading Companies</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join the growing list of companies that trust MVAD for their business solutions.
            </p>
          </div>

          <Card className="p-12 mvad-glass border-0">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
              {displayClients.map((client: any, index: number) => (
                <motion.div
                  key={client.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 0.6, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  className="relative h-16 grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              ))}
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
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help your business achieve similar results.
              Join our growing family of satisfied clients and experience the MVAD difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Become Our Client
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/recent-work">
                  View Our Work
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}