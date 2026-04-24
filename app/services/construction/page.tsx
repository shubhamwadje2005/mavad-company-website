"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Building,
  Home,
  Factory,
  Wrench,
  Shield,
  Clock,
  Award,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetConstructionQuery } from "@/lib/redux/services/constructionApi";

// Icon mapping for dynamic rendering
const iconMap: Record<string, any> = {
  'Building': Building,
  'Home': Home,
  'Factory': Factory,
  'Wrench': Wrench,
  'Shield': Shield,
  'Clock': Clock,
  'Award': Award,
  'Users': Users,
  'CheckCircle': CheckCircle,
};

export default function ConstructionPage() {
  const { data, isLoading } = useGetConstructionQuery();
  const construction = data?.data?.construction;

  // Sort by order field (create copies to avoid mutating Redux state)
  const stats = construction?.stats ? [...construction.stats].sort((a: any, b: any) => a.order - b.order) : [];
  const services = construction?.services ? [...construction.services].sort((a: any, b: any) => a.order - b.order) : [];
  const process = construction?.process ? [...construction.process].sort((a: any, b: any) => a.order - b.order) : [];
  const benefits = construction?.benefits ? [...construction.benefits].sort((a: any, b: any) => a.order - b.order) : [];
  const projects = construction?.projects ? [...construction.projects].sort((a: any, b: any) => a.order - b.order) : [];

  return (
    <div className="py-20">
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-orange"></div>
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
                {construction?.heroSection?.subtitle || 'Construction Services'}
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                {construction?.heroSection?.title || 'Professional Construction Solutions'}
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {construction?.heroSection?.description || 'From residential homes to commercial buildings and industrial facilities, we deliver high-quality construction projects on time and within budget. Your vision, our expertise.'}
              </p>
            </motion.div>

            {/* Stats */}
            {stats.length > 0 && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                {stats.map((stat: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <Card className="p-6 mvad-glass border-0">
                      <div className="text-3xl font-bold text-mvad-orange mb-2">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Services */}
            {services.length > 0 && (
              <div className="grid md:grid-cols-2 gap-8 mb-20">
                {services.map((service: any, index: number) => {
                  const Icon = iconMap[service.icon] || Building;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full p-8 mvad-glass border-0 mvad-card-hover">
                        <div className="w-16 h-16 bg-mvad-orange/10 rounded-2xl flex items-center justify-center mb-6">
                          <Icon className="h-8 w-8 text-mvad-orange" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="space-y-2">
                          {service.features?.map((feature: string, featureIndex: number) => (
                            <div key={featureIndex} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-mvad-orange" />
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
                  <h2 className="text-3xl font-bold mb-4">Our Construction Process</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    We follow a proven methodology to ensure successful project delivery from start to finish.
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
                        <div className="w-16 h-16 bg-mvad-orange text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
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
                  <h2 className="text-3xl font-bold mb-4">Why Choose MVAD Construction?</h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    We combine expertise, quality, and reliability to deliver exceptional construction projects.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {benefits.map((benefit: any, index: number) => {
                    const Icon = iconMap[benefit.icon] || Shield;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="p-6 text-center h-full mvad-glass border-0">
                          <div className="w-16 h-16 bg-mvad-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Icon className="h-8 w-8 text-mvad-blue" />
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
                    Take a look at some of our recent construction projects across different sectors.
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
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary">{project.category}</Badge>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                            {project.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {project.duration}
                            </Badge>
                            <Button variant="ghost" size="sm">
                              View Details
                              <ArrowRight className="ml-2 h-3 w-3" />
                            </Button>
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
                  Ready to Start Your Construction Project?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Let's discuss your construction needs and create a plan that brings your vision to life.
                  Get your free consultation and project estimate today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" asChild>
                    <Link href="/contact">
                      Get Free Estimate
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