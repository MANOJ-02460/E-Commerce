import { Link } from "react-router-dom";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  CreditCard,
  Truck,
  ShieldCheck,
  RotateCcw
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: {
      title: "Shop",
      links: [
 { label: "Maggam Work", href: "/category/maggam-work" },
{ label: "Computer Work", href: "/category/computer-work" },
{ label: "Designer Sarees", href: "/category/designer-sarees" },
{ label: "Bridal Lehengas", href: "/category/bridal-lehengas" },
{ label: "Custom Blouse Stitching", href: "/category/custom-blouse-stitching" },
{ label: "New Arrivals", href: "/category/new-arrivals" },
]
    },
    customerCare: {
      title: "Customer Care",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "FAQs", href: "/faqs" },
        // { label: "Shipping & Delivery", href: "/shipping" },
        // { label: "Returns & Exchanges", href: "/returns" },
        // { label: "Track Order", href: "/track-order" },
        // { label: "Size Guide", href: "/size-guide" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { label: "Our Story", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Press", href: "/press" },
        { label: "Sustainability", href: "/sustainability" },
        { label: "Store Locator", href: "/stores" },
      ],
    },
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-500" },
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-500" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-sky-500" },
    { icon: Youtube, href: "#", label: "Youtube", color: "hover:text-red-500" },
  ];

  const trustBadges = [
    { icon: Truck, label: "Free Shipping", desc: "Above ₹4999" },
    { icon: ShieldCheck, label: "Secure Payment", desc: "100% Protected" },
    { icon: RotateCcw, label: "Easy Returns", desc: "7-Day Policy" },
    { icon: CreditCard, label: "COD Available", desc: "Pay on Delivery" },
  ];

  return (
    <footer className="bg-gray-950 text-white">
      {/* Trust Bar */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 group cursor-default"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <badge.icon className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{badge.label}</p>
                  <p className="text-xs text-gray-400">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-block group">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img 
                    src="/logo2.png" 
                    alt="The Fashion Spot Logo" 
                    className="w-6 h-6 object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white leading-tight">
                    The Fashion Spot
                  </h3>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest">
                    Premium Styles
                  </span>
                </div>
              </div>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Curating premium fashion for the modern individual. 
              Quality, style, and sustainability in every thread.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 pt-2">
              <a 
                href="mailto:support@thefashionspot.com" 
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 text-yellow-400" />
                <span>support@thefashionspot.com</span>
              </a>
              <a 
                href="tel:+911234567890" 
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-yellow-400" />
                <span>+91 9440551370</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                <span>Nizamabad, Telangana, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 ${social.color} hover:bg-white/10 transition-all duration-300 hover:scale-110`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Shop */}
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
                  {footerLinks.shop.title}
                </h4>
                <ul className="space-y-3">
                  {footerLinks.shop.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        <span className="relative">
                          {link.label}
                          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customer Care */}
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
                  {footerLinks.customerCare.title}
                </h4>
                <ul className="space-y-3">
                  {footerLinks.customerCare.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        <span className="relative">
                          {link.label}
                          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
                  {footerLinks.company.title}
                </h4>
                <ul className="space-y-3">
                  {footerLinks.company.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors duration-200"
                      >
                        <span className="relative">
                          {link.label}
                          <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Newsletter Section */}
          <div className="mt-12 pt-8 border-t border-white/5">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
    
    {/* Text Section */}
    <div className="text-center md:text-left">
      <h4 className="text-lg font-semibold text-white mb-1">
        Stay in the loop
      </h4>
      <p className="text-sm text-gray-400">
        Subscribe for exclusive offers and style updates.
      </p>
    </div>

    {/* Form Section */}
    <form
      className="flex flex-col sm:flex-row gap-3 w-full md:w-auto"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full sm:w-64 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400/50 transition-colors"
      />
      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-3 bg-white text-gray-950 rounded-lg text-sm font-semibold hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 group"
      >
        Subscribe
        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </button>
    </form>

  </div>
</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500 text-center md:text-left">
              © {currentYear} The Fashion Spot. All rights reserved.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
              <Link to="/sitemap" className="hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>

            {/* Payment Icons */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[10px] text-gray-400 font-medium">
                VISA
              </div>
              <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[10px] text-gray-400 font-medium">
                MC
              </div>
              <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[10px] text-gray-400 font-medium">
                UPI
              </div>
              <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-[10px] text-gray-400 font-medium">
                COD
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;