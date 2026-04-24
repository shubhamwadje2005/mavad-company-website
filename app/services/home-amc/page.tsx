"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Home,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Shield,
  Clock,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetHomeAMCQuery } from "@/lib/redux/services/homeAMCApi";

// Icon mapping for dynamic rendering
const iconMap: Record<string, any> = {
  'Zap': Zap,
  'Droplets': Droplets,
  'Wind': Wind,
  'Home': Home,
  'Clock': Clock,
  'Shield': Shield,
  'Phone': Phone,
  'CheckCircle': CheckCircle,
  'Wrench': Wrench,
};

export default function HomeAMCPage() {
  const { data, isLoading } = useGetHomeAMCQuery();
  const homeAMC = data?.data?.homeAMC;

  // Sort by order field (create copies to avoid mutating Redux state)
  const services = homeAMC?.services ? [...homeAMC.services].sort((a: any, b: any) => a.order - b.order) : [];
  const packages = homeAMC?.packages ? [...homeAMC.packages].sort((a: any, b: any) => a.order - b.order) : [];
  const process = homeAMC?.process ? [...homeAMC.process].sort((a: any, b: any) => a.order - b.order) : [];
  const benefits = homeAMC?.benefits ? [...homeAMC.benefits].sort((a: any, b: any) => a.order - b.order) : [];

  return (
    <div className="py-20">
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-teal"></div>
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
              {homeAMC?.heroSection?.subtitle || 'Home AMC Services'}
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              {homeAMC?.heroSection?.title || 'Complete Home Maintenance'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {homeAMC?.heroSection?.description || 'Keep your home in perfect condition with our comprehensive Annual Maintenance Contract services. From electrical and plumbing to HVAC and general maintenance, we\'ve got you covered.'}
            </p>
          </motion.div>

        {/* Services */}
        {services.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {services.map((service: any, index: number) => {
              const Icon = iconMap[service.icon] || Wrench;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full p-8 mvad-glass border-0 mvad-card-hover">
                    <div className="w-16 h-16 bg-mvad-teal/10 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-mvad-teal" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {service.features?.map((feature: string, featureIndex: number) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-mvad-teal" />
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

        {/* Packages */}
        {packages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Choose Your Care Package</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select the maintenance package that best fits your home's needs and budget.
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
                  <Card className={`p-8 h-full mvad-glass border-0 relative ${pkg.popular ? 'ring-2 ring-mvad-teal' : ''}`}>
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-mvad-teal text-white">Most Popular</Badge>
                      </div>
                    )}

                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                      <div className="flex items-baseline justify-center mb-4">
                        <span className="text-4xl font-bold text-mvad-teal">{pkg.price}</span>
                        <span className="text-muted-foreground ml-1">{pkg.period}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{pkg.description}</p>
                    </div>

                    <div className="space-y-3 mb-8">
                      {pkg.features?.map((feature: string, featureIndex: number) => (
                        <div key={featureIndex} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-mvad-teal flex-shrink-0" />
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
                        Choose Plan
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
              <h2 className="text-3xl font-bold mb-4">How Our AMC Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our streamlined process ensures your home receives the best care possible.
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
                    <div className="w-16 h-16 bg-mvad-teal text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Home AMC?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experience peace of mind with our comprehensive home maintenance services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit: any, index: number) => {
                const Icon = iconMap[benefit.icon] || CheckCircle;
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

        {/* Emergency Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <Card className="p-8 bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-red-800 dark:text-red-200">
                24/7 Emergency Support
              </h3>
              <p className="text-red-600 dark:text-red-300 mb-6">
                For urgent maintenance emergencies, call our 24/7 hotline
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-red-500 hover:bg-red-600"
                  asChild
                >
                  <a href="tel:+91 70222 33008">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Emergency Line
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-red-500 text-red-500 hover:bg-red-50"
                  asChild
                >
                  <a
                    href="https://wa.me/7022233008?text=Emergency! I need immediate home maintenance assistance."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp Emergency
                  </a>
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
              Ready to Protect Your Home?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Don't wait for problems to arise. Start your Home AMC today and enjoy
              peace of mind knowing your home is in expert hands.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Started Today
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