'use client';

import { useParams } from 'next/navigation';
import type { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle,
  Code,
  Smartphone,
  Globe,
  Database,
  Cloud,
  Shield,
  Briefcase,
  Building,
  Calendar,
  Home,
  Factory,
  Zap,
  Users,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useGetServiceBySlugQuery } from '@/lib/redux/services/serviceApi';

// Icon mapping
const iconMap: Record<string, any> = {
  Code,
  Smartphone,
  Globe,
  Database,
  Cloud,
  Shield,
  Briefcase,
  Building,
  Calendar,
  Home,
  Factory,
  Zap,
  Users,
  Clock,
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data, isLoading, error } = useGetServiceBySlugQuery(slug);
  const service = data?.data?.service;

  if (isLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-mvad-blue mx-auto mb-4"></div>
              <p className="text-muted-foreground text-lg">Loading service details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The service you're looking for doesn't exist or has been removed.
            </p>
            <Button asChild>
              <Link href="/services">
                <ArrowRight className="mr-2 h-4 w-4 rotate-180" />
                Back to Services
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {service.heroSection?.heroImage && (
          <div className="absolute inset-0 z-0">
            <Image
              src={service.heroSection.heroImage}
              alt={service.heroSection.title || service.title}
              fill
              className="object-cover opacity-10"
            />
          </div>
        )}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            {service.icon && (
              <div className="w-20 h-20 bg-primary/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">{service.icon}</span>
              </div>
            )}
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              {service.heroSection?.title || service.title}
            </h1>
            {service.heroSection?.subtitle && (
              <p className="text-xl lg:text-2xl text-muted-foreground mb-6">
                {service.heroSection.subtitle}
              </p>
            )}
            {service.heroSection?.description && (
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                {service.heroSection.description}
              </p>
            )}
            {service.heroSection?.ctaText && service.heroSection?.ctaLink && (
              <Button size="lg" asChild>
                <Link href={service.heroSection.ctaLink}>
                  {service.heroSection.ctaText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Description */}
        {service.description && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <Card className="glass border-0">
              <CardContent className="p-8 lg:p-12">
                <p className="text-lg leading-relaxed text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          </motion.section>
        )}

        {/* Features Section */}
        {service.features && service.features.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Key Features
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">What We Offer</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feature: string, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full glass border-0 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <span className="text-base">{feature}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Services Subsections */}
        {service.servicesSubsections && service.servicesSubsections.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Services
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">Our Capabilities</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {service.servicesSubsections.map((subsection: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full glass border-0 overflow-hidden hover:shadow-lg transition-shadow">
                    {subsection.image && (
                      <div className="relative h-48">
                        <Image
                          src={subsection.image}
                          alt={subsection.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        {subsection.icon && <span className="text-3xl">{subsection.icon}</span>}
                        <CardTitle className="text-xl">{subsection.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{subsection.description}</p>
                      {subsection.features && subsection.features.length > 0 && (
                        <div className="space-y-2">
                          {subsection.features.map((feature: string, fIndex: number) => (
                            <div key={fIndex} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Technologies Section */}
        {service.technologies && service.technologies.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Technologies
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">Tools We Use</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {service.technologies.map((tech: string, index: number) => (
                <Badge key={index} variant="secondary" className="px-6 py-3 text-base">
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.section>
        )}

        {/* Process Steps */}
        {service.processSteps && service.processSteps.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Our Process
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">How We Work</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.processSteps.map((step: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <Card className="p-6 text-center h-full glass border-0">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                      {step.icon || step.step}
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </Card>
                  {index < service.processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border transform -translate-y-1/2" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Benefits Section */}
        {service.benefits && service.benefits.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Benefits
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">Why Choose This Service</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.benefits.map((benefit: string, index: number) => (
                <Card key={index} className="glass border-0">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-base">{benefit}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.section>
        )}

        {/* Why Choose Us */}
        {service.whyChooseUs && service.whyChooseUs.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Why Us
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">What Sets Us Apart</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.whyChooseUs.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 text-center h-full glass border-0">
                    {item.icon && (
                      <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">{item.icon}</span>
                      </div>
                    )}
                    <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Gallery */}
        {service.gallery && service.gallery.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Gallery
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">Our Work</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.gallery.map((imageUrl: string, index: number) => (
                <div key={index} className="relative h-64 rounded-lg overflow-hidden">
                  <Image src={imageUrl} alt={`Gallery ${index + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* FAQs */}
        {service.faqs && service.faqs.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                FAQs
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">Frequently Asked Questions</h2>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {service.faqs.map((faq: any, index: number) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.section>
        )}

        {/* Full Content */}
        {service.content && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <Card className="glass border-0">
              <CardContent className="p-8 lg:p-12 prose prose-lg max-w-none dark:prose-invert">
                <div dangerouslySetInnerHTML={{ __html: service.content }} />
              </CardContent>
            </Card>
          </motion.section>
        )}

        {/* CTA Section */}
        {service.ctaSection && (service.ctaSection.title || service.ctaSection.description) && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-12 text-center glass border-0 hero-gradient">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                {service.ctaSection.title || 'Ready to Get Started?'}
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                {service.ctaSection.description ||
                  "Let's discuss your project requirements and create a customized solution."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {service.ctaSection.primaryButtonText && service.ctaSection.primaryButtonLink && (
                  <Button size="lg" asChild>
                    <Link href={service.ctaSection.primaryButtonLink}>
                      {service.ctaSection.primaryButtonText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}
                {service.ctaSection.secondaryButtonText && service.ctaSection.secondaryButtonLink && (
                  <Button size="lg" variant="outline" asChild>
                    <Link href={service.ctaSection.secondaryButtonLink}>
                      {service.ctaSection.secondaryButtonText}
                    </Link>
                  </Button>
                )}
              </div>
            </Card>
          </motion.section>
        )}
      </div>
    </div>
  );
}
