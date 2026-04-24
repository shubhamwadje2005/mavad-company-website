"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useGetFooterQuery } from "@/lib/redux/services/footerApi";
import logo from "./../../public/logo.jpg";

// Fallback data if backend is not available
const fallbackQuickLinks = [
  { label: "About", url: "/about" },
  { label: "Contact", url: "/contact" },
  { label: "Services", url: "/services" },
  { label: "Careers", url: "/careers" },
];

const fallbackServices = [
  { label: "Business Consulting", url: "/services/business-consulting" },
  { label: "Construction", url: "/services/construction" },
  { label: "Event Management", url: "/services/event-management" },
  { label: "Software Development", url: "/services/software-development" },
  { label: "AMC Services", url: "/services/home-amc" },
];

const socialIconMap: Record<string, any> = {
  facebook: Facebook,
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
  youtube: Youtube,
};

export function Footer() {
  const { data, isLoading } = useGetFooterQuery();
  const footerData = data?.data?.footer;

  // Use API data if available, otherwise use fallback
  const companyName = footerData?.companyName || "MVAD";
  const description = footerData?.description || "From Idea to Completion - MVAD delivers comprehensive business solutions across consulting, construction, events, software development, and maintenance services.";
  const logoUrl = footerData?.logoUrl;
  const email = footerData?.email || "Support@mvadeventfulendeavors.com";
  const phone = footerData?.phone || "+91 7022233008";
  const address = footerData?.address || "Jawahar Vidyalaya Road, Khairi Plot, Jintur, Maharashtra, 431509";
  const copyright = footerData?.copyright || `© ${new Date().getFullYear()} MVAD. All rights reserved.`;

  const quickLinks = footerData?.quickLinks?.length > 0 ? footerData.quickLinks : fallbackQuickLinks;
  const services = footerData?.services?.length > 0 ? footerData.services : fallbackServices;

  // Build social links array from API data
  const socialLinks = [];
  if (footerData?.socialLinks) {
    if (footerData.socialLinks.facebook) {
      socialLinks.push({ icon: Facebook, href: footerData.socialLinks.facebook, label: "Facebook" });
    }
    if (footerData.socialLinks.twitter) {
      socialLinks.push({ icon: Twitter, href: footerData.socialLinks.twitter, label: "Twitter" });
    }
    if (footerData.socialLinks.linkedin) {
      socialLinks.push({ icon: Linkedin, href: footerData.socialLinks.linkedin, label: "LinkedIn" });
    }
    if (footerData.socialLinks.instagram) {
      socialLinks.push({ icon: Instagram, href: footerData.socialLinks.instagram, label: "Instagram" });
    }
    if (footerData.socialLinks.youtube) {
      socialLinks.push({ icon: Youtube, href: footerData.socialLinks.youtube, label: "YouTube" });
    }
  }

  // Fallback social links
  if (socialLinks.length === 0) {
    socialLinks.push(
      { icon: Facebook, href: "#", label: "Facebook" },
      { icon: Twitter, href: "#", label: "Twitter" },
      { icon: Linkedin, href: "#", label: "LinkedIn" },
      { icon: Instagram, href: "#", label: "Instagram" }
    );
  }

  return (
    <footer className="bg-gray-950 text-gray-200">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Link href="/" className="flex items-center space-x-2">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`${companyName} Logo`}
                  width={70}
                  height={70}
                  className="object-contain"
                />
              ) : (
                <Image
                  src={logo}
                  alt={`${companyName} Logo`}
                  width={70}
                  height={70}
                />
              )}
              <span className="text-2xl font-bold mvad-gradient-text">{companyName}</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {description}
            </p>
            {/* <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Button
                    key={social.label}
                    variant="ghost"
                    size="sm"
                    asChild
                    className="w-9 h-9 p-0 text-gray-400 hover:text-primary hover:bg-primary/10"
                  >
                    <Link href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                      <Icon className="h-4 w-4" />
                    </Link>
                  </Button>
                );
              })}
            </div> */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Button
                    key={social.label}
                    variant="ghost"
                    size="sm"
                    type="button"
                    className="w-9 h-9 p-0 text-gray-400 hover:text-primary hover:bg-primary/10"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                );
              })}
            </div>

          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link: any) => (
                <li key={link.label}>
                  <Link
                    href={link.url}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service: any) => (
                <li key={service.label}>
                  <Link
                    href={service.url}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-xs normal-case">
                  {address}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-gray-400 text-sm">{phone}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-gray-400 text-sm">{email}</p>
              </div>
            </div>

            {/* Google Reviews */}
            <div className="pt-4">
              <Button
                variant="outline"
                size="sm"
                asChild
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Link
                  href="https://share.google/hnbwu2YqK0uwFJegn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2"
                >
                  <Star className="h-4 w-4" />
                  <span>Review Us</span>
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-gray-400 text-sm">
            {copyright}
          </p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-gray-400 hover:text-primary text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 hover:text-primary text-sm transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
