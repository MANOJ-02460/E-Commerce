import { useEffect, useRef, useState } from "react";
import {
  Leaf,
  ShieldCheck,
  Star,
  Users,
  Eye,
  Lightbulb,
  ArrowRight,
  Play,
  Quote,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumb from "./../Breadcrumb";

// Custom hook for intersection observer animations
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return [ref, isIntersecting];
};

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [ref, isVisible] = useIntersectionObserver();
  
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className} ${
        isVisible 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function AboutUs() {
  const [activeVideo, setActiveVideo] = useState(false);

  const stats = [
    { value: "50K+", label: "Happy Customers" },
    { value: "100%", label: "Ethical Sourcing" },
    { value: "25+", label: "Countries Served" },
    { value: "4.9", label: "Average Rating" },
  ];

  const values = [
    { 
      icon: Leaf, 
      title: "Sustainability", 
      text: "Eco-conscious materials and zero-waste processes that protect our planet for future generations.",
      color: "bg-emerald-50 text-emerald-600"
    },
    { 
      icon: ShieldCheck, 
      title: "Integrity", 
      text: "Fair wages, transparent pricing, and responsible practices across our entire supply chain.",
      color: "bg-blue-50 text-blue-600"
    },
    { 
      icon: Star, 
      title: "Quality", 
      text: "Timeless designs crafted with premium materials that stand the test of time.",
      color: "bg-amber-50 text-amber-600"
    },
    { 
      icon: Users, 
      title: "Community", 
      text: "Empowering the artisans and communities behind every piece we create.",
      color: "bg-rose-50 text-rose-600"
    },
    { 
      icon: Eye, 
      title: "Transparency", 
      text: "Open books on sourcing, pricing, and impact. Nothing to hide, everything to share.",
      color: "bg-purple-50 text-purple-600"
    },
    { 
      icon: Lightbulb, 
      title: "Innovation", 
      text: "Pushing boundaries in sustainable fashion while honoring traditional craftsmanship.",
      color: "bg-cyan-50 text-cyan-600"
    },
  ];

  const team = [
    {
      name: "Emma Chen",
      role: "Founder & CEO",
      bio: "Former fashion buyer turned sustainability advocate",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Michael Park",
      role: "Creative Director",
      bio: "Award-winning designer with 15+ years experience",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
      social: { linkedin: "#", instagram: "#" }
    },
    {
      name: "Sarah Johnson",
      role: "Sustainability Lead",
      bio: "Environmental scientist and ethical fashion pioneer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Daniel Rivera",
      role: "Head of Operations",
      bio: "Supply chain expert focused on fair trade practices",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80",
      social: { linkedin: "#", instagram: "#" }
    },
  ];

  return (
    <main className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us", href: "#" }]} />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80"
            alt="The Fashion Spot - Our Story"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-32">
          <div className="max-w-2xl">
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6 border border-white/20">
                <Star className="w-4 h-4 text-yellow-400" />
                Est. 2020 • Sustainable Fashion
              </span>
            </FadeIn>
            
            <FadeIn delay={100}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                Fashion With a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                  Purpose
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={200}>
              <p className="text-xl text-white/80 leading-relaxed mb-8 max-w-lg">
                We're rewriting the rules of fashion. Ethical sourcing, 
                timeless design, and a commitment to people and planet.
              </p>
            </FadeIn>
            
            <FadeIn delay={300}>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="#story"
                  className="group inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300 hover:scale-105"
                >
                  Our Story
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="#team"
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 border border-white/30"
                >
                  Meet the Team
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section id="story" className="py-24 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <FadeIn>
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
                    alt="Our beginning"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-xl max-w-xs hidden lg:block">
                  <Quote className="w-8 h-8 text-yellow-400 mb-3" />
                  <p className="text-gray-700 font-medium italic mb-3">
                    "We started with a simple idea: fashion should feel good and do good."
                  </p>
                  <p className="text-sm text-gray-500">— Emma Chen, Founder</p>
                </div>
              </div>
            </FadeIn>

            {/* Content Side */}
            <div>
              <FadeIn>
                <span className="text-yellow-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
                  Our Beginning
                </span>
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  From a Small Studio to a Global Movement
                </h2>
              </FadeIn>
              
              <FadeIn delay={100}>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  What began in a tiny Mumbai studio with three sewing machines 
                  has evolved into a global community of makers, thinkers, and 
                  changemakers. We set out to prove that fashion can be beautiful, 
                  affordable, and ethical—all at once.
                </p>
              </FadeIn>
              
              <FadeIn delay={200}>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Today, we work with 200+ artisans across India, ensuring fair 
                  wages, safe working conditions, and the preservation of 
                  traditional crafts that have been passed down through generations.
                </p>
              </FadeIn>

              <FadeIn delay={300}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Ethical First</h4>
                      <p className="text-sm text-gray-600">100% transparent supply chain</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Carbon Neutral</h4>
                      <p className="text-sm text-gray-600">Offsetting 100% of emissions</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn>
              <span className="text-yellow-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
                What We Stand For
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600">
                These six principles guide every decision we make, from design 
                to delivery and beyond.
              </p>
            </FadeIn>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="group h-full bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-16 h-16 ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Video/Impact Section */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeIn>
                <span className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-4 block">
                  Our Impact
                </span>
                <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
                  Making a Difference, One Garment at a Time
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  In 2024 alone, we've diverted 50,000 kg of textile waste from 
                  landfills, provided fair wages to 200+ artisans, and planted 
                  10,000 trees through our reforestation initiative.
                </p>
              </FadeIn>
              
              <FadeIn delay={100}>
                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                  <div className="text-center sm:text-left">
                    <div className="text-4xl font-bold text-yellow-400 mb-1">50K</div>
                    <div className="text-sm text-gray-400">KG Waste Diverted</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-4xl font-bold text-yellow-400 mb-1">200+</div>
                    <div className="text-sm text-gray-400">Artisans Employed</div>
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-4xl font-bold text-yellow-400 mb-1">10K</div>
                    <div className="text-sm text-gray-400">Trees Planted</div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <Link
                  to="/sustainability"
                  className="inline-flex items-center gap-2 text-yellow-400 font-semibold hover:text-yellow-300 transition-colors group"
                >
                  Read Our Impact Report
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </FadeIn>
            </div>

            <FadeIn delay={200}>
              <div className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer" onClick={() => setActiveVideo(true)}>
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80"
                  alt="Our impact video"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white fill-white" />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn>
              <span className="text-yellow-600 font-semibold text-sm uppercase tracking-widest mb-4 block">
                The People Behind It All
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600">
                Passionate individuals united by a shared vision of transforming 
                the fashion industry.
              </p>
            </FadeIn>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="group">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 bg-gray-200">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Social Links */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {member.social.linkedin && (
                        <a href={member.social.linkedin} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-gray-900 transition-colors">
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a href={member.social.twitter} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-gray-900 transition-colors">
                          <Twitter className="w-5 h-5" />
                        </a>
                      )}
                      {member.social.instagram && (
                        <a href={member.social.instagram} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-gray-900 transition-colors">
                          <Instagram className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-yellow-600 font-medium text-sm mb-2">
                      {member.role}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Join Team CTA */}
          <FadeIn delay={400}>
            <div className="mt-20 text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-white rounded-3xl shadow-lg">
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Want to join our team?
                  </h3>
                  <p className="text-gray-600">
                    We're always looking for passionate people to join our mission.
                  </p>
                </div>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105 whitespace-nowrap"
                >
                  View Open Positions
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Ready to Be Part of the Change?
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Join thousands of conscious consumers who believe fashion can be 
              a force for good.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105"
              >
                Shop Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-full font-semibold hover:border-gray-900 transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}