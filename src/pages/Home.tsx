import { ArrowRight, Activity, Users, Calendar, Shield, Clock, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const services = [
    {
      title: 'Expert Consultations',
      desc: 'Connect with top-rated specialists across various medical fields.',
      icon: <Users className="h-6 w-6" />,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: '24/7 Emergency',
      desc: 'Round-the-clock emergency medical services with rapid response.',
      icon: <Clock className="h-6 w-6" />,
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Modern Diagnostics',
      desc: 'Advanced medical testing and imaging for accurate results.',
      icon: <Activity className="h-6 w-6" />,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'Patient Portal',
      desc: 'Securely manage your appointments and medical records online.',
      icon: <Shield className="h-6 w-6" />,
      color: 'bg-amber-100 text-amber-600'
    }
  ];

  return (
    <div id="home-page" className="overflow-x-hidden">
      {/* Hero Section */}
      <section id="hero" className="relative bg-medical-50 pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-medical-600 bg-white border border-medical-100 rounded-full uppercase shadow-sm">
                Trusted by 50,000+ Patients
              </span>
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-800 leading-[1.05] mb-8 tracking-tighter">
                HealthCore: Modern <span className="text-medical-600">Patient Care</span> Redefined
              </h1>
              <p className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
                Access world-class medical expertise with our advanced diagnostic technology 
                and compassionate care system. Your health journey starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  id="hero-book-btn"
                  to="/booking"
                  className="bg-medical-600 text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-medical-700 transition-all shadow-xl shadow-medical-600/20 transform hover:-translate-y-0.5 uppercase tracking-widest text-xs"
                >
                  Book Session <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  id="hero-doctors-btn"
                  to="/doctors"
                  className="bg-white text-slate-800 px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 border border-medical-100 hover:bg-medical-50 transition-all uppercase tracking-widest text-xs shadow-sm"
                >
                  Find Specialists
                </Link>
              </div>
              
              <div className="mt-16 flex items-center gap-10">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/100?u=doc${i}`}
                      alt="Doctor"
                      className="w-14 h-14 rounded-2xl border-4 border-white object-cover shadow-sm"
                    />
                  ))}
                  <div className="w-14 h-14 rounded-2xl border-4 border-white bg-medical-400 flex items-center justify-center text-medical-900 text-xs font-bold shadow-sm">
                    +40
                  </div>
                </div>
                <div>
                   <p className="text-xl font-bold text-slate-800 mb-1">Top Specialists</p>
                   <p className="text-sm text-slate-400 font-bold uppercase tracking-wider">Available 24/7</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000"
                  alt="VitalCare Hospital Facility"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              </div>
              
              {/* Floating Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 max-w-[240px]"
              >
                <div className="bg-emerald-100 p-3 rounded-full">
                  <HeartPulse className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">98%</p>
                  <p className="text-sm text-slate-500">Patient Satisfaction Rate</p>
                </div>
              </motion.div>

              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-sm font-semibold text-slate-700">Doctors Online Now</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-medical-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-slate-800 mb-6 tracking-tight">
              Specialized Medical Services
            </h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              We offer comprehensive medical care across various specialties, powered by 
              advanced technology and exceptional expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                whileHover={{ y: -10 }}
                className="p-10 bg-white rounded-[32px] border border-medical-50 hover:border-medical-200 hover:shadow-2xl hover:shadow-medical-600/5 transition-all group relative overflow-hidden"
              >
                <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform shadow-sm`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 tracking-tight">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                  {service.desc}
                </p>
                <Link to="/booking" className="text-medical-600 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-medical-700 transition-all">
                  Book Slot <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="absolute top-0 right-0 w-24 h-24 bg-medical-50/20 translate-x-12 -translate-y-12 rounded-full transition-transform group-hover:scale-150"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section id="cta" className="py-20 bg-medical-700 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">Need Immediate Assistance?</h2>
              <p className="text-medical-50 text-lg opacity-90 max-w-xl">
                Our team is available 24/7 to provide medical support and answer your queries.
                Book your appointment now to skip the wait.
              </p>
            </div>
            <div className="flex gap-4">
              <Link
                to="/booking"
                className="bg-white text-medical-700 px-8 py-4 rounded-full font-bold hover:bg-medical-50 transition-all shadow-xl"
              >
                Book Appointment Now
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top-right"></div>
      </section>
    </div>
  );
}
