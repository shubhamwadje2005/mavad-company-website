"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContactMutation } from "@/lib/redux/services/contactApi";
import { useGetContactInfoQuery } from "@/lib/redux/services/contactInfoApi";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const services = [
  "Business Consulting",
  "Construction",
  "Event Management",
  "Software Development",
  "Home AMC",
  "Industrial AMC",
  "Other"
];

// Fallback contact info
const fallbackContactInfo = [
  {
    icon: Phone,
    title: "Phone",
    content: "+91 7090644726",
    action: "tel:+917090644726"
  },
  {
    icon: Phone,
    title: "Phone (Toll-Free)",
    content: "18002676644",
    action: "tel:+18002676644"
  },
  {
    icon: Mail,
    title: "Email",
    content: "MVADGROUPS@GMAIL.COM",
    action: "mailto:info@mvad.com"
  },
  {
    icon: MapPin,
    title: "Address",
    content: "FEEDER NO. B, TQ. JINTUR, JINTUR, PARBHANI, JINTUR, MAHARASHTRA, INDIA, 431509",
    action: "https://maps.google.com/maps?q=123+Business+District,+City,+State"
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Mon - Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 4:00 PM",
    action: null
  }
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitContact, { isLoading: isSubmitting }] = useSubmitContactMutation();
  const { data: contactInfoData, isLoading: isLoadingContactInfo } = useGetContactInfoQuery();

  // Build contact info from API data or use fallback
  const apiContactInfo = contactInfoData?.data?.contactInfo;
  const contactInfo = [];

  if (apiContactInfo) {
    // Add phones
    apiContactInfo.phones?.forEach((phone: any) => {
      contactInfo.push({
        icon: Phone,
        title: phone.label,
        content: phone.number,
        action: `tel:${phone.number.replace(/\s/g, '')}`
      });
    });

    // Add emails
    apiContactInfo.emails?.forEach((email: any) => {
      contactInfo.push({
        icon: Mail,
        title: email.label,
        content: email.address,
        action: `mailto:${email.address}`
      });
    });

    // Add address
    if (apiContactInfo.address?.fullAddress) {
      contactInfo.push({
        icon: MapPin,
        title: "Address",
        content: apiContactInfo.address.fullAddress,
        action: apiContactInfo.mapUrl || null
      });
    }

    // Add business hours
    const businessHours = [];
    if (apiContactInfo.businessHours?.weekdays) businessHours.push(apiContactInfo.businessHours.weekdays);
    if (apiContactInfo.businessHours?.saturday) businessHours.push(apiContactInfo.businessHours.saturday);
    if (apiContactInfo.businessHours?.sunday) businessHours.push(apiContactInfo.businessHours.sunday);

    if (businessHours.length > 0) {
      contactInfo.push({
        icon: Clock,
        title: "Business Hours",
        content: businessHours.join('\n'),
        action: null
      });
    }
  }

  // Use fallback if no API data
  const displayContactInfo = contactInfo.length > 0 ? contactInfo : fallbackContactInfo;
  const whatsappNumber = apiContactInfo?.whatsapp?.number || '1234567890';
  const whatsappMessage = apiContactInfo?.whatsapp?.message || "Hi! I'm interested in your services.";
  const mapEmbedUrl = apiContactInfo?.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37846.20501937434!2d76.6554903!3d19.5918321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd06fec53b62799%3A0x17c9a57946d0e4e2!2sMVAD%20group!5e0!3m2!1sen!2sin!4v1726766500000!5m2!1sen!2sin";

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const watchedService = watch("service");

  const onSubmit = async (data: ContactForm) => {
    try {
      // Submit to API
      await submitContact(data).unwrap();

      setIsSubmitted(true);
      reset();
    } catch (error: any) {
      console.error("Error submitting contact form:", error);
      alert(error?.data?.message || "Failed to submit form. Please try again.");
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Thank You!</h1>
          <p className="text-muted-foreground mb-8">
            Your message has been sent successfully. We'll get back to you within 24 hours.
          </p>
          <Button onClick={() => setIsSubmitted(false)}>
            Send Another Message
          </Button>
        </motion.div>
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
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">Contact Us</Badge>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Let's Start a <span className="gradient-text">Conversation</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to transform your ideas into reality? Get in touch with our team
            for a free consultation and personalized solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
              <p className="text-muted-foreground mb-8">
                We're here to help and answer any questions you might have.
                We look forward to hearing from you.
              </p>
            </div>

            <div className="space-y-6">
              {displayContactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={`${info.title}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className={info.action ? "cursor-pointer" : ""}
                    onClick={() => info.action && window.open(info.action, '_blank')}
                  >
                    <Card className="p-4 hover:shadow-md transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{info.title}</h3>
                          <p className="text-sm text-muted-foreground whitespace-pre-line">
                            {info.content}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* WhatsApp Quick Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="p-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-green-800 dark:text-green-200">
                      Quick WhatsApp
                    </h3>
                    <p className="text-sm text-green-600 dark:text-green-300">
                      Get instant response
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="bg-green-500 hover:bg-green-600"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')}
                  >
                    Chat Now
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent className="px-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your full name"
                        {...register("name")}
                      />
                      {errors.name && (
                        <p className="text-sm text-destructive">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p className="text-sm text-destructive">{errors.phone.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service Interested *</Label>
                      <Select onValueChange={(value) => setValue("service", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service && (
                        <p className="text-sm text-destructive">{errors.service.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project or requirements..."
                      rows={6}
                      {...register("message")}
                    />
                    {errors.message && (
                      <p className="text-sm text-destructive">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Find Us Here</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="aspect-[16/9] w-full">
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MVAD Location"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}