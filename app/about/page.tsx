"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Eye,
  Award,
  Users,
  TrendingUp,
  Heart,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetAllContentQuery } from "@/lib/redux/services/contentApi";

// Icon mapping
const iconMap: Record<string, any> = {
  Target,
  Eye,
  Award,
  Users,
  TrendingUp,
  Heart,
};

// Fallback data
const fallbackValues = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in every project, ensuring the highest quality standards."
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Honesty and transparency guide all our business relationships and decisions."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe in the power of teamwork and building strong partnerships."
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "We embrace new technologies and creative solutions to deliver better results."
  }
];

const fallbackTimeline = [
  {
    year: "2014",
    title: "Company Founded",
    description: "MVAD was established with a vision to provide comprehensive business solutions."
  },
  {
    year: "2021",
    title: "First Major Project",
    description: "Successfully completed our first large-scale construction project, setting new standards."
  },
  {
    year: "2022",
    title: "Service Expansion",
    description: "Expanded into software development and event management services."
  },
  {
    year: "2023",
    title: "100 Clients Milestone",
    description: "Reached 100 satisfied clients across all service categories."
  },
  {
    year: "2024",
    title: "Innovation Hub",
    description: "Launched our innovation center focusing on emerging technologies and solutions."
  }
];

const fallbackAchievements = [
  "ISO 9001:2015 Certified",
  "Top Business Consultant Award 2023",
  "Green Building Excellence Recognition",
  "Best Event Management Company 2024",
  "Technology Innovation Award",
  "Customer Service Excellence"
];

export default function AboutPage() {
  const { data, isLoading } = useGetAllContentQuery({ pageName: 'about' });
  const contentList = data?.data?.data || [];

  // Helper function to get content by section name
  const getContent = (sectionName: string) => {
    return contentList.find((c: any) => c.sectionName.toLowerCase() === sectionName.toLowerCase())?.content;
  };

  // Get all sections
  const heroContent = getContent('hero') || {
    badge: 'About MVAD',
    heading: 'Transforming Ideas Into Reality',
    description: 'Since 2020, MVAD has been at the forefront of delivering comprehensive business solutions. From strategic consulting to technical implementation, we turn visions into tangible results that drive growth and success.'
  };

  const storyContent = getContent('story') || {
    badge: 'Our Story',
    title: 'From Idea to Completion - That\'s Our Promise',
    paragraph1: 'MVAD was born from a simple yet powerful idea: businesses shouldn\'t have to work with multiple vendors to bring their visions to life. Our founders recognized the challenges companies face when trying to coordinate different service providers for their projects.',
    paragraph2: 'Today, we\'ve evolved into a comprehensive solution provider that handles everything from initial business consultation to final project delivery. Our integrated approach ensures seamless execution, better communication, and superior results.',
    paragraph3: 'What sets us apart is our commitment to understanding your unique needs and delivering customized solutions that not only meet but exceed your expectations. We don\'t just complete projects; we build lasting partnerships.',
    imageUrl: 'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    button1Text: 'Explore Our Services',
    button1Link: '/services',
    button2Text: 'Work With Us',
    button2Link: '/contact'
  };

  const missionContent = getContent('mission') || {
    icon: 'Target',
    title: 'Our Mission',
    description: 'To empower businesses by providing comprehensive, integrated solutions that transform ideas into successful realities. We strive to be the single point of contact for all your business needs, delivering excellence through innovation, expertise, and unwavering commitment to your success.'
  };

  const visionContent = getContent('vision') || {
    icon: 'Eye',
    title: 'Our Vision',
    description: 'To become the leading integrated business solutions provider, recognized globally for our innovative approach, exceptional quality, and transformative impact on our clients\' success. We envision a future where businesses can focus on their core strengths while we handle the rest.'
  };

  const valuesContent = getContent('values') || {
    badge: 'Our Values',
    heading: 'What Drives Us Forward',
    description: 'Our core values shape every decision we make and every solution we deliver.',
    items: fallbackValues
  };

  const timelineContent = getContent('timeline') || getContent('journey') || {
    badge: 'Our Journey',
    heading: 'Milestones & Achievements',
    description: 'A look at our growth and key milestones that have shaped MVAD into what we are today.',
    items: fallbackTimeline
  };

  const achievementsContent = getContent('achievements') || getContent('recognition') || {
    badge: 'Recognition',
    heading: 'Awards & Certifications',
    description: 'We\'re proud to be recognized for our commitment to excellence and innovation.',
    items: fallbackAchievements
  };

  const ctaContent = getContent('cta') || {
    heading: 'Ready to Work With Us?',
    description: 'Join hundreds of satisfied clients who have trusted MVAD to bring their ideas to life. Let\'s start your success story today.',
    button1Text: 'Get Started Today',
    button1Link: '/contact',
    button2Text: 'View Our Work',
    button2Link: '/recent-work'
  };

  // Map icon names to components
  const getMissionIcon = () => iconMap[missionContent.icon] || Target;
  const getVisionIcon = () => iconMap[visionContent.icon] || Eye;

  const MissionIcon = getMissionIcon();
  const VisionIcon = getVisionIcon();

  if (isLoading) {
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
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <Badge variant="outline" className="mb-4">{heroContent.badge}</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            {heroContent.heading.split(' ').map((word: string, index: number) => {
              const isSpecialWord = word === 'Reality' || word === 'Completion' || word === 'Ideas';
              return (
                <span key={index} className={isSpecialWord ? 'gradient-text' : ''}>
                  {word}{' '}
                </span>
              );
            })}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {heroContent.description}
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <Badge variant="secondary">{storyContent.badge}</Badge>
              <h2 className="text-3xl font-bold">
                {storyContent.title}
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {storyContent.paragraph1 && <p>{storyContent.paragraph1}</p>}
              {storyContent.paragraph2 && <p>{storyContent.paragraph2}</p>}
              {storyContent.paragraph3 && <p>{storyContent.paragraph3}</p>}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {storyContent.button1Text && (
                <Button size="lg" asChild>
                  <Link href={storyContent.button1Link || '/services'}>
                    {storyContent.button1Text}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
              {storyContent.button2Text && (
                <Button size="lg" variant="outline" asChild>
                  <Link href={storyContent.button2Link || '/contact'}>
                    {storyContent.button2Text}
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              <Image
                src={storyContent.imageUrl}
                alt="MVAD Team at Work"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
            </div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg"
            >
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm opacity-90">Happy Clients</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -top-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg"
            >
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm opacity-90">Success Rate</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="h-full p-8 glass border-0">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <MissionIcon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{missionContent.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {missionContent.description}
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="h-full p-8 glass border-0">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <VisionIcon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{visionContent.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {visionContent.description}
              </p>
            </Card>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{valuesContent.badge}</Badge>
            <h2 className="text-3xl font-bold mb-4">{valuesContent.heading}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {valuesContent.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valuesContent.items && valuesContent.items.map((value: any, index: number) => {
              const ValueIcon = iconMap[value.icon] || Target;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center p-6 h-full glass border-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <ValueIcon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Timeline Section */}
        {timelineContent.items && timelineContent.items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">{timelineContent.badge}</Badge>
              <h2 className="text-3xl font-bold mb-4">{timelineContent.heading}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {timelineContent.description}
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-4 md:left-1/2 md:-ml-0.5 top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-12">
                {timelineContent.items.map((item: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                  >
                    <div className="flex-1 md:pr-8 md:pl-8">
                      <Card className={`p-6 ${index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'} ml-12 md:ml-0`}>
                        <Badge variant="secondary" className="mb-2">
                          {item.year}
                        </Badge>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </Card>
                    </div>

                    <div className="absolute left-4 md:left-1/2 md:-ml-3 w-6 h-6 bg-primary rounded-full border-4 border-background" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Achievements */}
        {achievementsContent.items && achievementsContent.items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">{achievementsContent.badge}</Badge>
              <h2 className="text-3xl font-bold mb-4">{achievementsContent.heading}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {achievementsContent.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievementsContent.items.map((achievement: string, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-4 glass border-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Award className="h-4 w-4 text-yellow-600" />
                      </div>
                      <span className="text-sm font-medium">{achievement}</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-12 glass border-0">
            <h2 className="text-3xl font-bold mb-4">
              {ctaContent.heading}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {ctaContent.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {ctaContent.button1Text && (
                <Button size="lg" asChild>
                  <Link href={ctaContent.button1Link || '/contact'}>
                    {ctaContent.button1Text}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
              {ctaContent.button2Text && (
                <Button size="lg" variant="outline" asChild>
                  <Link href={ctaContent.button2Link || '/recent-work'}>
                    {ctaContent.button2Text}
                  </Link>
                </Button>
              )}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
