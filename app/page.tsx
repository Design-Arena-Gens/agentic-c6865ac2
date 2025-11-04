'use client';

import { motion } from 'framer-motion';
import { Shield, Phone, Mail, MapPin, Building2, Users, Award, Target, Zap, CheckCircle, ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Business Solutions",
      description: "Complete business setup, consulting, and management services for local to corporate operations."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "HR & Staffing",
      description: "Professional recruitment, training, and human resource management solutions."
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Digital Marketing",
      description: "Strategic marketing, branding, and online presence development for your business."
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "IT Services",
      description: "Technology solutions, software development, and IT infrastructure support."
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Legal & Compliance",
      description: "Business registration, licensing, tax filing, and legal documentation services."
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Property Solutions",
      description: "Real estate consultation, property management, and documentation services."
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "10+", label: "Years Experience" },
    { number: "50+", label: "Services Offered" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="min-h-screen bg-royal-black text-silver-light">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-royal-black/90 backdrop-blur-md border-b border-royal-silver/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="relative">
                <Shield className="w-12 h-12 text-royal-silver" strokeWidth={2} />
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-royal-black">S</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-royal-silver glow-text">SAHUKAR GROUP</h1>
                <p className="text-xs text-silver-dark">All Problem, One Solution</p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:text-royal-silver transition-colors">Home</a>
              <a href="#about" className="hover:text-royal-silver transition-colors">About</a>
              <a href="#services" className="hover:text-royal-silver transition-colors">Services</a>
              <a href="#contact" className="hover:text-royal-silver transition-colors">Contact</a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-royal-silver text-royal-black font-semibold rounded-lg hover-glow"
              >
                Connect Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-royal-silver"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden pb-4 space-y-3"
            >
              <a href="#home" className="block hover:text-royal-silver transition-colors">Home</a>
              <a href="#about" className="block hover:text-royal-silver transition-colors">About</a>
              <a href="#services" className="block hover:text-royal-silver transition-colors">Services</a>
              <a href="#contact" className="block hover:text-royal-silver transition-colors">Contact</a>
              <button className="w-full px-6 py-2 bg-royal-silver text-royal-black font-semibold rounded-lg">
                Connect Now
              </button>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #c0c0c0 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block mb-8"
            >
              <div className="relative">
                <Shield className="w-32 h-32 text-royal-silver mx-auto" strokeWidth={1.5} />
                <span className="absolute inset-0 flex items-center justify-center text-6xl font-bold text-royal-black">S</span>
                <div className="absolute inset-0 bg-royal-silver/20 blur-3xl rounded-full"></div>
              </div>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
              All Problem, One Solution
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-royal-silver mb-6">
              SAHUKAR GROUP
            </h2>
            <p className="text-xl md:text-2xl text-silver-dark mb-4">
              From home to business, we solve everything under one trusted name.
            </p>
            <p className="text-lg text-silver-dark mb-12">
              Connect Me. — Your Trusted Partner in Indore, Madhya Pradesh
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-royal-silver text-royal-black font-bold text-lg rounded-lg hover-glow flex items-center justify-center gap-2"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-royal-silver text-royal-silver font-bold text-lg rounded-lg hover:bg-royal-silver/10 transition-all"
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-royal-silver rounded-full flex justify-center">
            <div className="w-1 h-3 bg-royal-silver rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-royal-silver/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-bold text-royal-silver mb-2">{stat.number}</h3>
                <p className="text-silver-dark">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Who We Are</h2>
            <div className="w-24 h-1 bg-royal-silver mx-auto mb-8"></div>
            <p className="text-xl text-silver-dark max-w-3xl mx-auto">
              Sahukar Group is a local-to-corporate service ecosystem founded by <span className="text-royal-silver font-semibold">Krishna Sahukar</span> in Indore, Madhya Pradesh.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-6 text-royal-silver">Our Mission</h3>
              <p className="text-lg text-silver-dark mb-6">
                We believe in the power of <span className="text-royal-silver">one trusted partner</span> who can handle all your needs — from personal services to complete business solutions.
              </p>
              <p className="text-lg text-silver-dark mb-6">
                Our approach combines traditional trust with modern efficiency, creating a seamless experience for individuals and businesses alike.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-royal-silver flex-shrink-0 mt-1" />
                  <span>Trusted by hundreds of clients across Madhya Pradesh</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-royal-silver flex-shrink-0 mt-1" />
                  <span>Comprehensive solutions for home and business needs</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-royal-silver flex-shrink-0 mt-1" />
                  <span>Professional team with deep local expertise</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-royal-silver/10 border-2 border-royal-silver/30 rounded-2xl p-8 hover-glow">
                <h3 className="text-2xl font-bold mb-4 text-royal-silver">Why Choose Us?</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Award className="w-6 h-6 text-royal-silver flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">Premium Quality</h4>
                      <p className="text-sm text-silver-dark">Every service delivered with excellence</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-royal-silver flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">Trusted Partner</h4>
                      <p className="text-sm text-silver-dark">Your success is our commitment</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Zap className="w-6 h-6 text-royal-silver flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-1">Fast Solutions</h4>
                      <p className="text-sm text-silver-dark">Quick turnaround without compromising quality</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-royal-silver/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Our Services</h2>
            <div className="w-24 h-1 bg-royal-silver mx-auto mb-8"></div>
            <p className="text-xl text-silver-dark max-w-3xl mx-auto">
              Comprehensive solutions tailored for your success — from startups to established businesses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-royal-silver/10 border border-royal-silver/20 rounded-xl p-8 hover-glow cursor-pointer"
              >
                <div className="text-royal-silver mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-royal-silver">{service.title}</h3>
                <p className="text-silver-dark">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-royal-silver/20 to-royal-silver/10 border-2 border-royal-silver/30 rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 glow-text">Ready to Get Started?</h2>
            <p className="text-xl text-silver-dark mb-8 max-w-2xl mx-auto">
              Let's connect and discuss how Sahukar Group can solve your problems and drive your success forward.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-royal-silver text-royal-black font-bold text-lg rounded-lg hover-glow inline-flex items-center gap-2"
            >
              Connect with Krishna Sahukar <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-royal-silver/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">Contact Us</h2>
            <div className="w-24 h-1 bg-royal-silver mx-auto mb-8"></div>
            <p className="text-xl text-silver-dark">
              We're here to help. Reach out to us anytime.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-royal-silver/10 border border-royal-silver/20 rounded-xl hover-glow"
            >
              <Phone className="w-12 h-12 text-royal-silver mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-royal-silver">Call Us</h3>
              <p className="text-silver-dark">+91-XXXXX-XXXXX</p>
              <p className="text-sm text-silver-dark mt-2">Mon-Sat, 9AM-7PM</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-royal-silver/10 border border-royal-silver/20 rounded-xl hover-glow"
            >
              <Mail className="w-12 h-12 text-royal-silver mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-royal-silver">Email Us</h3>
              <p className="text-silver-dark">info@sahukargroup.com</p>
              <p className="text-sm text-silver-dark mt-2">24/7 Support</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-royal-silver/10 border border-royal-silver/20 rounded-xl hover-glow"
            >
              <MapPin className="w-12 h-12 text-royal-silver mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-royal-silver">Visit Us</h3>
              <p className="text-silver-dark">Indore</p>
              <p className="text-silver-dark">Madhya Pradesh, India</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-royal-black border-t border-royal-silver/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-10 h-10 text-royal-silver" />
                <div>
                  <h3 className="text-xl font-bold text-royal-silver">SAHUKAR GROUP</h3>
                  <p className="text-xs text-silver-dark">All Problem, One Solution</p>
                </div>
              </div>
              <p className="text-silver-dark mb-4">
                Your trusted partner for comprehensive business and personal solutions in Indore, Madhya Pradesh.
              </p>
              <p className="text-sm text-silver-dark">
                Founded by <span className="text-royal-silver font-semibold">Krishna Sahukar</span>
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold text-royal-silver mb-4">Quick Links</h4>
              <ul className="space-y-2 text-silver-dark">
                <li><a href="#home" className="hover:text-royal-silver transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-royal-silver transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-royal-silver transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-royal-silver transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-royal-silver mb-4">Services</h4>
              <ul className="space-y-2 text-silver-dark">
                <li>Business Solutions</li>
                <li>HR & Staffing</li>
                <li>Digital Marketing</li>
                <li>IT Services</li>
                <li>Legal & Compliance</li>
              </ul>
            </div>
          </div>

          <div className="section-divider mb-8"></div>

          <div className="text-center text-silver-dark">
            <p>&copy; {new Date().getFullYear()} Sahukar Group. All rights reserved.</p>
            <p className="text-sm mt-2">Designed with precision and trust in mind.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
