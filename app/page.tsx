"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  TrendingUp,
  Building,
  Calendar,
  Code,
  Wrench,
  Briefcase,
  Star,
  Zap,
  Shield,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollObserver } from "@/components/ui/scroll-observer";
import { Play, PlayCircle } from "lucide-react";
import { useGetPageContentQuery } from "@/lib/redux/services/contentApi";
import { useGetAllServicesQuery } from "@/lib/redux/services/serviceApi";

const headingWords = ["Transform", "Your", "Vision", "Into", "Reality"];
// Lazy load non-critical components
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials"));

// Icon mapping for service icons from database
const serviceIconMap: Record<string, any> = {
  "Briefcase": Briefcase,
  "Building": Building,
  "Calendar": Calendar,
  "Code": Code,
  "Wrench": Wrench,
  "Home": Building,
  "Factory": Building,
};

// Color schemes for services
const serviceColorSchemes = [
  { color: "from-mvad-blue to-mvad-teal", bgColor: "bg-mvad-blue/10", iconColor: "text-mvad-blue" },
  { color: "from-mvad-orange to-red-600", bgColor: "bg-mvad-orange/10", iconColor: "text-mvad-orange" },
  { color: "from-mvad-purple to-mvad-pink", bgColor: "bg-mvad-purple/10", iconColor: "text-mvad-purple" },
  { color: "from-mvad-green to-mvad-teal", bgColor: "bg-mvad-green/10", iconColor: "text-mvad-green" },
  { color: "from-mvad-teal to-mvad-blue", bgColor: "bg-mvad-teal/10", iconColor: "text-mvad-teal" },
];

const hardcodedServices = [
  {
    icon: Briefcase,
    title: "Business Consulting",
    description: "Strategic planning and business optimization solutions",
    href: "/services/business-consulting",
    color: "from-mvad-blue to-mvad-teal",
    bgColor: "bg-mvad-blue/10",
    iconColor: "text-mvad-blue"
  },
  {
    icon: Building,
    title: "Construction",
    description: "Professional construction and project management",
    href: "/services/construction",
    color: "from-mvad-orange to-red-600",
    bgColor: "bg-mvad-orange/10",
    iconColor: "text-mvad-orange"
  },
  {
    icon: Calendar,
    title: "Event Management",
    description: "Complete event planning and execution services",
    href: "/services/event-management",
    color: "from-mvad-purple to-mvad-pink",
    bgColor: "bg-mvad-purple/10",
    iconColor: "text-mvad-purple"
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Custom software and web development solutions",
    href: "/services/software-development",
    color: "from-mvad-green to-mvad-teal",
    bgColor: "bg-mvad-green/10",
    iconColor: "text-mvad-green"
  },
  {
    icon: Wrench,
    title: "AMC Services",
    description: "Comprehensive maintenance and support contracts",
    href: "/services/home-amc",
    color: "from-mvad-teal to-mvad-blue",
    bgColor: "bg-mvad-teal/10",
    iconColor: "text-mvad-teal"
  },
];

const stats = [
  { icon: Users, value: "500+", label: "Happy Clients", color: "text-mvad-blue" },
  { icon: Award, value: "50+", label: "Projects Completed", color: "text-mvad-green" },
  { icon: TrendingUp, value: "98%", label: "Success Rate", color: "text-mvad-purple" },
  { icon: Star, value: "4.9", label: "Client Rating", color: "text-mvad-orange" },
];

const features = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Quick turnaround times without compromising quality",
    color: "text-mvad-orange"
  },
  {
    icon: Shield,
    title: "Reliable Solutions",
    description: "Tested and proven methodologies for consistent results",
    color: "text-mvad-blue"
  },
  {
    icon: Target,
    title: "Goal-Oriented",
    description: "Focused on achieving your specific business objectives",
    color: "text-mvad-green"
  },
];

export default function Home() {
  // Fetch page content from backend
  const { data: pageContentData, isLoading } = useGetPageContentQuery({ pageName: 'home' });
  const pageContent = pageContentData?.data?.content || [];

  // Fetch services from backend
  const { data: servicesData, isLoading: servicesLoading } = useGetAllServicesQuery({ isActive: true });
  const apiServices = servicesData?.data?.data || [];

  // Transform API services to match component structure
  const transformedServices = apiServices.map((service: any, index: number) => ({
    icon: serviceIconMap[service.icon || "Briefcase"] || Briefcase,
    title: service.title,
    description: service.shortDescription || service.description.substring(0, 100),
    href: `/services/${service.slug}`,
    ...serviceColorSchemes[index % serviceColorSchemes.length]
  }));

  // Use API services if available, otherwise use hardcoded
  const displayServices = transformedServices.length > 0 ? transformedServices : hardcodedServices;

  // Get content sections with fallbacks
  const heroContent = pageContent.find((c: any) => c.sectionName === 'hero')?.content || {
    badge: '✨ From Idea to Completion',
    heading: 'Transform Your Vision Into Reality',
    description: 'MVAD delivers comprehensive business solutions across consulting, construction, events, software development, and maintenance services. Whatever your need, we make it happen.',
    primaryButton: { text: 'Get Started', link: '/contact' },
    secondaryButton: { text: 'Our Services', link: '/services' },
    tertiaryButton: { text: 'Watch Demo', link: '/watch-demo' },
    heroImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlb3BsZSUyMG9mZmljZXxlbnwwfHwwfHx8MA%3D%3D'
  };

  const servicesContent = pageContent.find((c: any) => c.sectionName === 'services')?.content || {
    badge: 'Our Services',
    title: 'Comprehensive Solutions for Every Need',
    description: 'From strategic consulting to technical implementation, we provide end-to-end services that drive your business forward.'
  };

  const featuresContent = pageContent.find((c: any) => c.sectionName === 'features')?.content || {
    badge: 'Why Choose MVAD',
    title: 'Built for Excellence',
    description: 'We combine industry expertise with innovative approaches to deliver solutions that exceed expectations.'
  };

  const ctaContent = pageContent.find((c: any) => c.sectionName === 'cta')?.content || {
    badge: 'Ready to Start?',
    title: "Let's Turn Your Ideas Into Reality",
    description: 'Ready to take your business to the next level? Contact us today for a free consultation and discover how MVAD can help you achieve your goals.',
    primaryButton: { text: 'Get Free Consultation', link: '/contact' },
    secondaryButton: { text: 'View Our Work', link: '/recent-work' }
  };

  if (isLoading || servicesLoading) {
    return (
      <div className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-mvad-blue mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center mvad-hero-bg circuit-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-mvad-blue/5 via-transparent to-mvad-pink/5" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge
                  variant="secondary"
                  className="mb-4 px-3 py-1.5 rounded-full text-sm font-medium
             bg-blue-100/30 text-white-700 shadow-sm animate-pulse-glow"
                >
                  {heroContent.badge}
                </Badge>


                {/* <h2 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
                  Transform Your{" "}
                  <br />
                  Vision

                  Into{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-teal-400 to-green-400">
                    Reality
                  </span>
                </h2> */}
                <h4 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
                  {heroContent.heading.split(' ').map((word: string, index: number) => {
                    const isLastWord = index === heroContent.heading.split(' ').length - 1;
                    return (
                      <motion.span
                        key={`${word}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.5, type: "spring", stiffness: 100 }}
                        className={`inline-block ${isLastWord ? "bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-teal-400 to-green-400" : ""
                          } mr-2`}
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </h4>

                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                  {heroContent.description}
                </p>
              </div>
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Get Started */}
                      <Button
                        size="default"
                        asChild
                        className="rounded-full px-6 py-3 text-base font-medium 
          bg-gradient-to-r from-blue-600 to-purple-600 
          text-white shadow-md transition-all duration-300
          hover:translate-y-[-2px] hover:shadow-lg"
                      >
                        <Link href={heroContent.primaryButton.link} className="flex items-center justify-center">
                          {heroContent.primaryButton.text}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>

                      {/* Our Services */}
                      <Button
                        size="default"
                        variant="outline"
                        asChild
                        className="rounded-full px-6 py-3 text-base font-medium
          border-2 border-blue-600 text-blue-600
          transition-all duration-300
          hover:bg-blue-600 hover:text-white hover:translate-y-[-2px]"
                      >
                        <Link href={heroContent.secondaryButton.link}>{heroContent.secondaryButton.text}</Link>
                      </Button>

                      {/* Watch Demo */}
                      <Button
                        size="default"
                        variant="outline"
                        asChild
                        className="rounded-full px-6 py-3 text-base font-medium
          border-2 border-purple-600 text-purple-600
          transition-all duration-300
          hover:bg-purple-600 hover:text-white hover:translate-y-[-2px]"
                      >
                        <Link href={heroContent.tertiaryButton.link} className="flex items-center justify-center">
                          <Play className="mr-2 h-4 w-4" />
                          {heroContent.tertiaryButton.text}
                        </Link>
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>



            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 animate-float">
                <Image
                  src={heroContent.heroImage}
                  alt="MVAD - From Idea to Completion"
                  width={600}
                  height={600}
                  className="mx-auto rounded-2xl shadow-2xl mvad-card-hover"
                  priority
                  loading="eager"
                />
              </div>

              {/* Enhanced Floating Elements */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-24 h-24 bg-mvad-blue/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 w-32 h-32 bg-mvad-pink/20 rounded-full blur-xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 right-0 w-16 h-16 bg-mvad-green/30 rounded-full blur-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section with Enhanced Animations */}
      <ScrollObserver>
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="outline" className="mb-4">{servicesContent.badge}</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                {servicesContent.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {servicesContent.description}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-animation">
              {displayServices.map((service: any, index: number) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service._id || service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <Card className="h-full mvad-glass mvad-card-hover border-0 group-hover:border-primary/20 transition-all duration-500">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-xl ${service.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`h-6 w-6 ${service.iconColor}`} />
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {service.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground">{service.description}</p>
                        <Button variant="ghost" asChild className="w-full justify-between group-hover:bg-primary/10">
                          <Link href={service.href}>
                            Learn More
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollObserver>

      {/* Enhanced Stats Section */}
      {/* <ScrollObserver>
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center space-y-2 group"
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow">
                      <Icon className={`h-8 w-8 ${stat.color} group-hover:scale-110 transition-transform`} />
                    </div>
                    <motion.div
                      className={`text-3xl lg:text-4xl font-bold ${stat.color}`}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollObserver> */}

      {/* Features Section */}
      <ScrollObserver>
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">{featuresContent.badge}</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                {featuresContent.title.includes('Excellence') ? (
                  <>
                    Built for <span className="mvad-gradient-text">Excellence</span>
                  </>
                ) : (
                  featuresContent.title
                )}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {featuresContent.description}
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="group"
                  >
                    <Card className="text-center p-8 h-full mvad-glass border-0 mvad-card-hover">
                      <motion.div
                        className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className={`h-8 w-8 ${feature.color}`} />
                      </motion.div>
                      <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollObserver>

      {/* Lazy-loaded Testimonials */}
      <TestimonialsSection />

      {/* Enhanced CTA Section */}
      <ScrollObserver>
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-8"
            >
              <Card className="p-12 mvad-glass border-0 circuit-bg relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-4 right-4 w-12 h-12 border-2 border-mvad-blue/20 rounded-full"
                />

                <Badge variant="outline" className="mb-4">{ctaContent.badge}</Badge>
                <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                  {ctaContent.title.includes('Reality') ? (
                    <>
                      Let's Turn Your Ideas Into <span className="mvad-gradient-text">Reality</span>
                    </>
                  ) : (
                    ctaContent.title
                  )}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                  {ctaContent.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="px-6 py-3 text-base rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:translate-y-[-2px] transition-all duration-300">
                    <Link href={ctaContent.primaryButton.link} className="flex items-center justify-center">
                      {ctaContent.primaryButton.text}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  <Button size="lg" variant="outline" asChild>
                    <Link href={ctaContent.secondaryButton.link}>
                      {ctaContent.secondaryButton.text}
                    </Link>
                  </Button>
                </div>

              </Card>
            </motion.div>
          </div>
        </section>
      </ScrollObserver>
    </div>
  );
}