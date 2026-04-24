"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Factory,
  Cog,
  BarChart3,
  Shield,
  Clock,
  Phone,
  AlertTriangle,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetIndustrialAMCQuery } from "@/lib/redux/services/industrialAMCApi";

// Icon mapping for dynamic rendering
const iconMap: Record<string, any> = {
  'Cog': Cog,
  'BarChart3': BarChart3,
  'Shield': Shield,
  'Settings': Settings,
  'Clock': Clock,
  'Phone': Phone,
};

export default function IndustrialAMCPage() {
  const { data, isLoading } = useGetIndustrialAMCQuery();
  const industrialAMC = data?.data?.industrialAMC;

  // Sort by order field (create copies to avoid mutating Redux state)
  const services = industrialAMC?.services ? [...industrialAMC.services].sort((a: any, b: any) => a.order - b.order) : [];
  const packages = industrialAMC?.packages ? [...industrialAMC.packages].sort((a: any, b: any) => a.order - b.order) : [];
  const industries = industrialAMC?.industries ? [...industrialAMC.industries].sort((a: any, b: any) => a.order - b.order) : [];
  const benefits = industrialAMC?.benefits ? [...industrialAMC.benefits].sort((a: any, b: any) => a.order - b.order) : [];
  const process = industrialAMC?.process ? [...industrialAMC.process].sort((a: any, b: any) => a.order - b.order) : [];

  return (
    <div className="py-20">
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600"></div>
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
              {industrialAMC?.heroSection?.subtitle || 'Industrial AMC Services'}
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              {industrialAMC?.heroSection?.title || 'Industrial Maintenance Excellence'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {industrialAMC?.heroSection?.description || 'Keep your industrial operations running at peak performance with our comprehensive Annual Maintenance Contract services. From predictive maintenance to emergency support, we ensure maximum uptime and efficiency.'}
            </p>
          </motion.div>

        {/* Services */}
        {services.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {services.map((service: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full p-8 mvad-glass border-0 mvad-card-hover">
                  <div className="w-16 h-16 bg-gray-500/10 rounded-2xl flex items-center justify-center mb-6">
                    <span className="text-4xl">{service.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.features?.map((feature: string, featureIndex: number) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-gray-600" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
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
                Our industrial maintenance expertise spans across multiple sectors and facility types.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden mvad-glass border-0 mvad-card-hover">
                    {industry.image && (
                      <div className="relative h-32">
                        <Image
                          src={industry.image}
                          alt={industry.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{industry.name}</h3>
                      <p className="text-sm text-muted-foreground">{industry.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Packages */}
        {packages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Industrial AMC Packages</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the maintenance package that matches your industrial facility's requirements.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {packages.map((pkg: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={pkg.popular ? "scale-105" : ""}
                >
                  <Card className={`p-8 h-full mvad-glass border-0 relative ${pkg.popular ? 'ring-2 ring-gray-500' : ''}`}>
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-gray-600 text-white">Most Popular</Badge>
                      </div>
                    )}

                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                      <div className="flex items-baseline justify-center mb-4">
                        <span className="text-4xl font-bold text-gray-600">{pkg.price}</span>
                        <span className="text-muted-foreground ml-1">{pkg.period}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{pkg.description}</p>
                    </div>

                    <div className="space-y-3 mb-8">
                      {pkg.features?.map((feature: string, featureIndex: number) => (
                        <div key={featureIndex} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-gray-600 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className="w-full"
                      variant={pkg.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/contact">
                        Get Quote
                      </Link>
                    </Button>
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
              <h2 className="text-3xl font-bold mb-4">Our Implementation Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We follow a systematic approach to implement and manage your industrial maintenance program.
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
                    <div className="w-16 h-16 bg-gray-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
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
              <h2 className="text-3xl font-bold mb-4">Benefits of Industrial AMC</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Maximize operational efficiency and minimize costs with our comprehensive maintenance services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full mvad-glass border-0">
                    <div className="w-16 h-16 bg-mvad-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl">{benefit.icon}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Emergency Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="p-8 bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-orange-800 dark:text-orange-200">
                Industrial Emergency Response
              </h3>
              <p className="text-orange-600 dark:text-orange-300 mb-6">
                Critical equipment failure? Our emergency response team is available 24/7
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600"
                  asChild
                >
                  <a href="tel:+917022233008">
                    <Phone className="mr-2 h-4 w-4" />
                    Emergency Hotline
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-orange-500 text-orange-500 hover:bg-orange-50"
                  asChild
                >
                  <Link href="/contact">
                    Request Service
                  </Link>
                </Button>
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
              Optimize Your Industrial Operations
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Don't let equipment failures disrupt your operations. Partner with us for
              comprehensive industrial maintenance that keeps your facility running smoothly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Custom Quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">
                  View All Services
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