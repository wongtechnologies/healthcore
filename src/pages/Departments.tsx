import { Heart, Activity, Baby, Stethoscope, Microscope, Brain, Bone, Eye, Shield, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const departments = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    desc: 'Specialized care for heart health, including diagnostics, treatment of heart diseases, and surgery.',
    icon: <Heart className="h-8 w-8 text-rose-500" />,
    stats: '15+ Specialists',
    image: 'https://images.unsplash.com/photo-1628348061344-850df31953a2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'neurology',
    name: 'Neurology',
    desc: 'Advanced treatment for disorders of the nervous system, brain, and spinal cord.',
    icon: <Brain className="h-8 w-8 text-purple-500" />,
    stats: '10+ Specialists',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    desc: 'Compassionate medical care for infants, children, and adolescents with specialized child-friendly facilities.',
    icon: <Baby className="h-8 w-8 text-blue-500" />,
    stats: '20+ Specialists',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2ad46?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    desc: 'Expert care for musculoskeletal issues, sports injuries, and joint replacements.',
    icon: <Bone className="h-8 w-8 text-orange-500" />,
    stats: '12+ Specialists',
    image: 'https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    desc: 'Complete eye care services from routine exams to advanced surgical procedures.',
    icon: <Eye className="h-8 w-8 text-teal-500" />,
    stats: '8+ Specialists',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics',
    desc: 'State-of-the-art laboratory and imaging services for accurate and timely medical testing.',
    icon: <Microscope className="h-8 w-8 text-emerald-500" />,
    stats: '24/7 Availability',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Departments() {
  return (
    <div id="departments-page" className="bg-medical-50 min-h-screen pt-12 pb-24 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-[10px] font-bold tracking-widest uppercase text-medical-600 bg-white px-4 py-1.5 rounded-full border border-medical-100 shadow-sm mb-6 inline-block">Medical Specialties</span>
          <h1 className="text-5xl lg:text-6xl font-display font-bold text-slate-800 mb-6 tracking-tighter leading-none">Specialized Care Centers</h1>
          <p className="text-slate-500 text-lg font-medium italic leading-relaxed">
            Discover our multi-disciplinary approach to modern healthcare through our 
            dedicated centers of excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {departments.map((dept, idx) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group cursor-pointer bg-white p-6 rounded-[48px] shadow-2xl shadow-medical-600/5 hover:shadow-medical-600/10 border border-medical-50 transition-all"
            >
              <div className="relative h-64 rounded-[36px] overflow-hidden mb-8">
                <img
                  src={dept.image}
                  alt={dept.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-800/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <div className="bg-white/90 backdrop-blur-md p-3.5 rounded-[20px] shadow-lg">
                    {dept.icon}
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-display font-bold text-slate-800 mb-4 tracking-tight px-2 leading-none">
                {dept.name}
              </h3>
              <p className="text-slate-500 mb-8 leading-relaxed px-2 font-medium text-sm">
                {dept.desc}
              </p>
              <div className="flex items-center justify-between px-2">
                <span className="text-[10px] font-bold text-medical-600 uppercase tracking-widest bg-medical-50 px-3 py-1 rounded-full">
                  {dept.stats}
                </span>
                <Link
                  to={`/doctors?dept=${dept.name}`}
                  className="text-medical-600 hover:text-medical-700 transition-all"
                >
                  <ArrowRight className="h-5 w-5 hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Support Section */}
        <div className="mt-32 p-12 bg-white rounded-[64px] flex flex-col lg:flex-row items-center gap-16 border border-medical-50 shadow-2xl shadow-medical-600/5">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-display font-bold text-slate-800 mb-6 leading-none tracking-tight">
              Looking for a specific <br /><span className="text-medical-600">Health Solution?</span>
            </h2>
            <p className="text-slate-500 text-lg mb-10 font-medium leading-relaxed italic">
              Our clinical advisory team is available to guide you toward the right specialist.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-medical-600 text-white px-10 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-medical-700 transition-all shadow-xl shadow-medical-600/20">
                Contact Advisory
              </button>
              <Link to="/booking" className="bg-medical-50 text-medical-700 px-10 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-medical-100 transition-all">
                Quick Consult
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            <div className="bg-medical-50 p-8 rounded-[40px] border border-medical-100 mt-12">
              <Activity className="h-8 w-8 text-medical-600 mb-6" />
              <h4 className="font-bold text-slate-800 mb-2 uppercase tracking-wide text-sm">Vital Checks</h4>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">Global Standards</p>
            </div>
            <div className="bg-medical-600 p-8 rounded-[40px] text-white shadow-xl shadow-medical-600/30">
              <Shield className="h-8 w-8 text-white mb-6 opacity-80" />
              <h4 className="font-bold mb-2 uppercase tracking-wide text-sm">Verified Care</h4>
              <p className="text-[11px] text-medical-100 font-bold uppercase tracking-widest">Insured Access</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
