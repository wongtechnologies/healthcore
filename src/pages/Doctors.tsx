import { useState, useEffect } from 'react';
import { Search, Filter, Star, Calendar, MessageSquare, Stethoscope } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { collection, onSnapshot, setDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';

const doctorsDataSeed = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    experience: '12 Years',
    rating: 4.9,
    reviews: 120,
    image: 'https://i.pravatar.cc/300?img=47',
    department: 'Cardiology',
    status: 'Available'
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Neurologist',
    experience: '15 Years',
    rating: 4.8,
    reviews: 95,
    image: 'https://i.pravatar.cc/300?img=11',
    department: 'Neurology',
    status: 'Busy'
  },
  {
    id: '3',
    name: 'Dr. Emily Williams',
    specialty: 'Pediatrician',
    experience: '8 Years',
    rating: 5.0,
    reviews: 210,
    image: 'https://i.pravatar.cc/300?img=26',
    department: 'Pediatrics',
    status: 'Available'
  },
  {
    id: '4',
    name: 'Dr. James Anderson',
    specialty: 'Orthopedic Surgeon',
    experience: '20 Years',
    rating: 4.7,
    reviews: 150,
    image: 'https://i.pravatar.cc/300?img=13',
    department: 'Orthopedics',
    status: 'Available'
  },
  {
    id: '5',
    name: 'Dr. Lisa Thompson',
    specialty: 'Dermatologist',
    experience: '10 Years',
    rating: 4.9,
    reviews: 180,
    image: 'https://i.pravatar.cc/300?img=32',
    department: 'Dermatology',
    status: 'Available'
  },
  {
    id: '6',
    name: 'Dr. Robert Miller',
    specialty: 'Oncologist',
    experience: '18 Years',
    rating: 4.8,
    reviews: 130,
    image: 'https://i.pravatar.cc/300?img=59',
    department: 'Oncology',
    status: 'Busy'
  }
];

export default function Doctors() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const doctorsPath = 'doctors';
    const unsubscribe = onSnapshot(collection(db, doctorsPath), (snapshot) => {
      if (snapshot.empty) {
        // Seed some data for demo purposes if empty
        doctorsDataSeed.forEach(async (doctor) => {
          await setDoc(doc(db, doctorsPath, doctor.id), doctor);
        });
      } else {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setDoctors(data);
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const departments = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'Oncology'];

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'All' || doc.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div id="doctors-page" className="bg-medical-50 min-h-screen pt-12 pb-24 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div>
            <h1 className="text-5xl font-display font-bold text-slate-800 mb-4 tracking-tighter">Medical Specialists</h1>
            <p className="text-slate-500 font-medium max-w-2xl leading-relaxed italic">
              Connect with our world-class medical team dedicated to your personalized wellness.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Find a specialist..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-medical-400 bg-white shadow-2xl shadow-medical-600/5 text-sm font-bold placeholder:text-slate-300"
              />
            </div>
            <div className="relative">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="appearance-none w-full px-8 py-4 rounded-2xl border-none focus:ring-2 focus:ring-medical-400 bg-white shadow-2xl shadow-medical-600/5 text-sm font-bold cursor-pointer"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredDoctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-2xl shadow-medical-600/5 border border-medical-50 hover:shadow-medical-600/10 transition-all group"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 right-6">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    doc.status === 'Available' ? 'bg-medical-100 text-medical-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {doc.status}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-2">{doc.name}</h3>
                    <p className="text-medical-600 font-bold text-xs uppercase tracking-widest">{doc.specialty}</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-medical-50 px-3 py-1.5 rounded-xl">
                    <Star className="h-3 w-3 text-medical-600 fill-current" />
                    <span className="text-xs font-bold text-medical-700">{doc.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-[10px] text-slate-400 mb-10 font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-medical-300" />
                    {doc.experience} Path
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-3.5 w-3.5 text-medical-300" />
                    {doc.reviews} Logs
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Link
                    to={`/booking?doctorId=${doc.id}`}
                    className="flex justify-center items-center py-4 bg-medical-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-medical-700 transition-all shadow-lg shadow-medical-600/20"
                  >
                    Schedule
                  </Link>
                  <button
                    className="flex justify-center items-center py-4 bg-medical-50 text-slate-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-medical-100 transition-all border border-medical-100/50"
                  >
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="py-20 text-center">
            <div className="bg-slate-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No doctors found</h3>
            <p className="text-slate-500">Try adjusting your search or filter keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
}
