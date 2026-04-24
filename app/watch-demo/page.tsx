"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play, ArrowLeft, CheckCircle, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const demoVideos = [
  {
    title: "Business Consulting Process",
    description: "See how we transform businesses through strategic consulting",
    duration: "3:45",
    thumbnail: "https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop",
    category: "Consulting"
  },
  {
    title: "Construction Project Management",
    description: "From planning to completion - our construction expertise",
    duration: "5:20",
    thumbnail: "https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop",
    category: "Construction"
  },
  {
    title: "Event Management Excellence",
    description: "Behind the scenes of our premium event planning",
    duration: "4:15",
    thumbnail: "https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop",
    category: "Events"
  },
  {
    title: "Software Development Workflow",
    description: "Our agile development process in action",
    duration: "6:30",
    thumbnail: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop",
    category: "Software"
  }
];

const features = [
  {
    icon: CheckCircle,
    title: "Real Projects",
    description: "Actual client projects and case studies"
  },
  {
    icon: Clock,
    title: "Quick Overview",
    description: "Get insights in just a few minutes"
  },
  {
    icon: Users,
    title: "Expert Commentary",
    description: "Our team explains the process"
  }
];

export default function WatchDemoPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          
          <Badge variant="outline" className="mb-4">Demo Videos</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            See MVAD in <span className="mvad-gradient-text">Action</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Watch our demo videos to see how we deliver exceptional results across 
            all our service areas. From idea to completion, witness our expertise firsthand.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center p-6 mvad-glass border-0">
                  <div className="w-12 h-12 bg-mvad-blue/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-mvad-blue" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Demo Videos */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {demoVideos.map((video, index) => (
            <motion.div
              key={video.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden mvad-glass border-0 mvad-card-hover">
                <div className="relative group cursor-pointer">
                  <div 
                    className="aspect-video bg-cover bg-center"
                    style={{ backgroundImage: `url(${video.thumbnail})` }}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="h-8 w-8 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary">{video.category}</Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <Badge variant="outline" className="bg-black/50 text-white border-white/20">
                        {video.duration}
                      </Badge>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{video.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{video.description}</p>
                  <Button className="w-full">
                    <Play className="mr-2 h-4 w-4" />
                    Watch Demo
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-12 mvad-glass border-0">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Impressed by what you've seen? Let's discuss how we can bring your 
              vision to life with the same level of excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Started Today
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">
                  Explore Services
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}