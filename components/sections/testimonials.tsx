"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollObserver } from "@/components/ui/scroll-observer";

const testimonials = [
  {
    name: "Masoom Rajput",
    company: "Tech Innovations Inc.",
    content: "Their service is very good and they have made arrangements also on time and my reception has been great. Thank you for MVad caterers event management.",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
    rating: 5,
    service: "Business Consulting"
  },
  {
    name: "Ranjit Rathod",
    company: "BuildPro Construction",
    content: "Their construction management expertise saved us time and money on our biggest project yet. Professional team with exceptional attention to detail.",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
    rating: 5,
    service: "Construction"
  },
  {
    name: "Subita Bera",
    company: "EventMasters",
    content: "My sister wedding food and decoration creativity.Their catering food is very good, I had gone to a wedding, I really liked eating at the wedding.",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop&crop=face",
    rating: 5,
    service: "Event Management"
  },
];

export default function TestimonialsSection() {
  return (
    <ScrollObserver>
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients
              have to say about working with MVAD.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full mvad-glass border-0 mvad-card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 + i * 0.1 }}
                        >
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {testimonial.service}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-6 italic leading-relaxed group-hover:text-foreground transition-colors">
                      "{testimonial.content}"
                    </p>
                    <motion.div
                      className="flex items-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="relative">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          className="rounded-full mr-3 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all"
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800" />
                      </div>
                      <div>
                        <div className="font-semibold group-hover:text-primary transition-colors">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.company}
                        </div>
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </ScrollObserver>
  );
}