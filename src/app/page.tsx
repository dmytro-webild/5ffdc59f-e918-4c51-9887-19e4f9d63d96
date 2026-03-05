"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Award, Mail, Sparkles, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="smallMedium"
      sizing="largeSizeMediumTitles"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Design Studio"
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "features" },
            { name: "Work", id: "metrics" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get Started", href: "contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Elevate Your Brand Through Exceptional Design"
          description="We craft meaningful digital experiences that resonate with your audience, combining strategic thinking with creative excellence to transform your vision into reality."
          tag="Design Excellence"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          buttons={[
            { text: "Explore Our Work", href: "metrics" },
            { text: "Learn More", href: "about" },
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/empty-desk-luxurious-loft-apartment-with-modern-minimalist-design_482257-126418.jpg"
          imageAlt="Modern design studio workspace with creative team collaborating"
          mediaAnimation="slide-up"
          imagePosition="right"
          fixedMediaHeight={true}
          ariaLabel="Hero section showcasing design studio expertise"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Our Story"
          tagIcon={Award}
          tagAnimation="opacity"
          title="We believe great design is the intersection of strategy, creativity, and human-centered thinking. With over a decade of experience, we've partnered with innovative brands to create designs that not only look exceptional but drive real business results."
          buttons={[{ text: "View Our Services", href: "features" }]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSix
          title="Our Design Process"
          description="A structured approach to creating impactful solutions that align with your brand vision and business objectives."
          tag="How We Work"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          features={[
            {
              id: 1,
              title: "Discovery & Strategy",              description: "We begin by deeply understanding your market, competitors, and audience to develop a strategic foundation for all design decisions.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-s-hands-business-papers_176420-5033.jpg",              imageAlt: "Strategic planning and research phase"},
            {
              id: 2,
              title: "Design & Development",              description: "Our team creates compelling visual concepts and interactive prototypes that bring your brand to life with precision and creativity.",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-man-working-with-tablet_23-2149930989.jpg",              imageAlt: "Design mockups and digital prototyping"},
            {
              id: 3,
              title: "Refinement & Launch",              description: "Through rigorous testing and refinement, we ensure every detail is polished before delivering a solution that exceeds expectations.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-working-office_329181-16293.jpg",              imageAlt: "Quality assurance and final implementation"},
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Impact by the Numbers"
          description="Our work speaks through measurable results and meaningful client partnerships."
          tag="Our Impact"
          tagIcon={TrendingUp}
          tagAnimation="blur-reveal"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          metrics={[
            { id: "1", value: "150+", description: "Projects Completed" },
            { id: "2", value: "98%", description: "Client Satisfaction Rate" },
            { id: "3", value: "12 Years", description: "Industry Experience" },
            { id: "4", value: "50+", description: "Award-Winning Designs" },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          tagIcon={Mail}
          tagAnimation="opacity"
          title="Get Design Insights Delivered"
          description="Subscribe to our newsletter for the latest design trends, industry insights, and exclusive resources to elevate your brand."
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/join-us-register-newsletter-concept_53876-132697.jpg"
          imageAlt="Newsletter subscription interface"
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe at any time from our mailing list."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Services",              items: [
                { label: "Brand Design", href: "#" },
                { label: "Digital Products", href: "#" },
                { label: "Web Design", href: "#" },
                { label: "UX Strategy", href: "#" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "about" },
                { label: "Our Process", href: "features" },
                { label: "Portfolio", href: "metrics" },
                { label: "Contact", href: "contact" },
              ],
            },
            {
              title: "Connect",              items: [
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Dribbble", href: "https://dribbble.com" },
              ],
            },
          ]}
          copyrightText="© 2025 Design Studio. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
