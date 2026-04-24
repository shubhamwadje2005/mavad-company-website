"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Calendar,
  Users,
  Music,
  Camera,
  MapPin,
  Clock,
  Award,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetEventManagementQuery } from "@/lib/redux/services/eventManagementApi";

// Icon mapping for dynamic rendering
const iconMap: Record<string, any> = {
  'Users': Users,
  'Heart': Heart,
  'Music': Music,
  'Award': Award,
  'Calendar': Calendar,
  'Camera': Camera,
  'MapPin': MapPin,
  'Clock': Clock,
  'CheckCircle': CheckCircle,
};

export default function EventManagementPage() {
  const { data, isLoading } = useGetEventManagementQuery();
  const eventManagement = data?.data?.eventManagement;

  // Sort by order field (create copies to avoid mutating Redux state)
  const services = eventManagement?.services ? [...eventManagement.services].sort((a: any, b: any) => a.order - b.order) : [];
  const process = eventManagement?.process ? [...eventManagement.process].sort((a: any, b: any) => a.order - b.order) : [];
  const benefits = eventManagement?.benefits ? [...eventManagement.benefits].sort((a: any, b: any) => a.order - b.order) : [];
  const events = eventManagement?.events ? [...eventManagement.events].sort((a: any, b: any) => a.order - b.order) : [];

  return (
    <div className="py-20">
      {isLoading ? (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-purple"></div>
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
              {eventManagement?.heroSection?.subtitle || 'Event Management'}
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              {eventManagement?.heroSection?.title || 'Exceptional Event Experiences'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {eventManagement?.heroSection?.description || 'From intimate gatherings to large-scale conferences, we create memorable events that exceed expectations. Our comprehensive event management services handle every detail from concept to completion.'}
            </p>
          </motion.div>

        {/* Services */}
        {services.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {services.map((service: any, index: number) => {
              const Icon = iconMap[service.icon] || Users;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full p-8 mvad-glass border-0 mvad-card-hover">
                    <div className="w-16 h-16 bg-mvad-purple/10 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-mvad-purple" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-2">
                      {service.features?.map((feature: string, featureIndex: number) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-mvad-purple" />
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
              <h2 className="text-3xl font-bold mb-4">Our Event Management Process</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We follow a proven methodology to ensure your event is perfectly executed.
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
                    <div className="w-16 h-16 bg-mvad-purple text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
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
              <h2 className="text-3xl font-bold mb-4">Why Choose MVAD Events?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We combine creativity, expertise, and attention to detail to create unforgettable experiences.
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
                      <div className="w-16 h-16 bg-mvad-pink/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8 text-mvad-pink" />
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

        {/* Recent Events */}
        {events.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Recent Events</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Take a look at some of our recent successful events across different categories.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {events.map((event: any, index: number) => (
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
                        src={event.image}
                        alt={event.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-3">{event.title}</h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {event.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {event.attendees}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {event.duration}
                          </div>
                        </div>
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
              Ready to Plan Your Perfect Event?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's bring your vision to life. Contact us today for a free consultation 
              and let our expert team create an unforgettable experience for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Plan Your Event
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
        </>
      )}
    </div>
  );
}