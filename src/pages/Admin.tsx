import { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  UserRound, 
  Activity, 
  Search, 
  Filter, 
  MoreVertical,
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { collection, query, onSnapshot, orderBy, doc, getDoc } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';

export default function Admin() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [appointments, setAppointments] = useState<any[]>([]);
  const [totalPatients, setTotalPatients] = useState(0);
  const [activeDoctors, setActiveDoctors] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      if (!auth.currentUser) {
        navigate('/login');
        return;
      }

      const adminDoc = await getDoc(doc(db, 'admins', auth.currentUser.uid));
      if (!adminDoc.exists()) {
        const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (userDoc.data()?.role !== 'admin') {
           navigate('/dashboard');
           return;
        }
      }
      setIsAdmin(true);
    };

    checkAdmin();

    if (isAdmin) {
      const appointmentsPath = 'appointments';
      const qAppt = query(collection(db, appointmentsPath), orderBy('createdAt', 'desc'));
      const unsubscribeAppt = onSnapshot(qAppt, (snapshot) => {
        setAppointments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      }, (err) => handleFirestoreError(err, OperationType.LIST, appointmentsPath));

      const usersPath = 'users';
      const unsubscribeUsers = onSnapshot(collection(db, usersPath), (snapshot) => {
        setTotalPatients(snapshot.size);
        const userMap: Record<string, string> = {};
        snapshot.docs.forEach(d => {
          userMap[d.id] = d.data().displayName || d.data().name || 'Unknown';
        });
        setPatientsMap(userMap);
      }, (err) => handleFirestoreError(err, OperationType.LIST, usersPath));

      const doctorsPath = 'doctors';
      const unsubscribeDoctors = onSnapshot(collection(db, doctorsPath), (snapshot) => {
        setActiveDoctors(snapshot.size);
        const docMap: Record<string, string> = {};
        snapshot.docs.forEach(d => {
          docMap[d.id] = d.data().name;
        });
        setDoctorsMap(docMap);
      }, (err) => handleFirestoreError(err, OperationType.LIST, doctorsPath));

      return () => {
        unsubscribeAppt();
        unsubscribeUsers();
        unsubscribeDoctors();
      };
    }
  }, [navigate, isAdmin]);

  const [patientsMap, setPatientsMap] = useState<Record<string, string>>({});
  const [doctorsMap, setDoctorsMap] = useState<Record<string, string>>({});

  if (!isAdmin) return null;

  const stats = [
    { name: 'Total Patients', value: totalPatients.toLocaleString(), change: '+12%', icon: <Users className="h-6 w-6 text-blue-600" />, bg: 'bg-blue-50' },
    { name: 'Appointments', value: appointments.length.toString(), change: '+5%', icon: <Calendar className="h-6 w-6 text-emerald-600" />, bg: 'bg-emerald-50' },
    { name: 'Active Doctors', value: activeDoctors.toString(), change: '0%', icon: <UserRound className="h-6 w-6 text-purple-600" />, bg: 'bg-purple-50' },
    { name: 'Revenue', value: '$240k', change: '+8%', icon: <Activity className="h-6 w-6 text-amber-600" />, bg: 'bg-amber-50' },
  ];

  return (
    <div id="admin-panel" className="bg-[#f8fafc] min-h-screen pt-12 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-slate-900">Hospital Administration</h1>
              <p className="text-slate-500">System overview and management dashboard.</p>
            </div>
            <div className="flex gap-4">
              <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
                <Clock className="h-4 w-4" /> Activity Log
              </button>
              <button className="px-5 py-2.5 bg-medical-700 text-white rounded-xl font-bold hover:bg-medical-800 transition-all flex items-center gap-2 shadow-lg shadow-medical-700/20">
                <TrendingUp className="h-4 w-4" /> Report Export
              </button>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.name}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`${stat.bg} p-3 rounded-xl`}>{stat.icon}</div>
                <span className="text-xs font-bold text-emerald-600 px-2 py-1 bg-emerald-50 rounded-lg">
                  {stat.change}
                </span>
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-sm font-bold text-slate-400">{stat.name}</p>
            </motion.div>
          ))}
        </div>

        {/* Appointments Management */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <h3 className="text-xl font-bold text-slate-900">Today's Appointments</h3>
                <div className="flex bg-slate-50 p-1 rounded-xl">
                  {['All', 'Confirmed', 'Pending', 'Cancelled'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setActiveFilter(f)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                        activeFilter === f ? 'bg-white text-medical-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-0 overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 border-b border-slate-50">
                    <tr>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 tracking-wider uppercase">Patient</th>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 tracking-wider uppercase">Specialist</th>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 tracking-wider uppercase">Status</th>
                      <th className="px-8 py-4 text-xs font-bold text-slate-400 tracking-wider uppercase">Time</th>
                      <th className="px-8 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {appointments.filter(reg => activeFilter === 'All' || reg.status === activeFilter).map((reg) => (
                      <tr key={reg.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                              {patientsMap[reg.patientId]?.charAt(0) || '?'}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">{patientsMap[reg.patientId] || reg.patientId}</p>
                              <p className="text-xs text-slate-400">{reg.reason}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <p className="font-bold text-slate-700">{doctorsMap[reg.doctorId] || reg.doctorId}</p>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                             {reg.status === 'Completed' && <CheckCircle className="h-4 w-4 text-emerald-500" />}
                             {reg.status === 'InProgress' && <Activity className="h-4 w-4 text-blue-500 animate-pulse" />}
                             {reg.status === 'Upcoming' && <Clock className="h-4 w-4 text-amber-500" />}
                             {reg.status === 'Cancelled' && <XCircle className="h-4 w-4 text-red-500" />}
                             <span className="text-sm font-bold text-slate-700">{reg.status}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-sm font-bold text-slate-900">{reg.time}</p>
                          <p className="text-xs text-slate-400 font-medium">{reg.date}</p>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                            <MoreVertical className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="p-6 bg-slate-50/50 text-center">
                <button className="text-sm font-bold text-medical-700 hover:text-medical-800 flex items-center gap-1 mx-auto">
                  View Full Schedule <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-900 rounded-[32px] p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="bg-medical-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <AlertCircle className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">Internal Alerts</h4>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  3 doctors have requested leave for the upcoming week. Check staff scheduling to avoid service gaps.
                </p>
                <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                  Review Requests
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-medical-500/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
              <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center justify-between">
                Resource Status <span className="text-xs font-bold text-slate-400">Real-time</span>
              </h4>
              <div className="space-y-6">
                {[
                  { name: 'ICU Beds', value: 85, color: 'bg-emerald-500' },
                  { name: 'Operation Theaters', value: 40, color: 'bg-amber-500' },
                  { name: 'Emergency Capacity', value: 92, color: 'bg-emerald-500' },
                  { name: 'Ventilators', value: 15, color: 'bg-red-500' },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span className="text-slate-600">{item.name}</span>
                      <span className="text-slate-900">{item.value}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
