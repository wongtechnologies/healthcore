import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Bell, 
  Settings, 
  LogOut, 
  Plus, 
  ArrowUpRight,
  Clock,
  User,
  Activity,
  Download
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';

const navItems = [
  { id: 'overview', name: 'Overview', icon: <LayoutDashboard className="h-5 w-5" /> },
  { id: 'appointments', name: 'Appointments', icon: <Calendar className="h-5 w-5" /> },
  { id: 'reports', name: 'Medical Reports', icon: <FileText className="h-5 w-5" /> },
  { id: 'notifications', name: 'Notifications', icon: <Bell className="h-5 w-5" /> },
  { id: 'settings', name: 'Settings', icon: <Settings className="h-5 w-5" /> },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [appointments, setAppointments] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) {
      navigate('/login');
      return;
    }

    // Fetch doctors to map names
    const doctorsPath = 'doctors';
    const unsubscribeDoctors = onSnapshot(collection(db, doctorsPath), (snapshot) => {
      const docMap: Record<string, string> = {};
      snapshot.docs.forEach(d => {
        docMap[d.id] = d.data().name;
      });
      setDoctors(docMap);
    }, (err) => handleFirestoreError(err, OperationType.LIST, doctorsPath));

    const appointmentsPath = 'appointments';
    const qAppt = query(
      collection(db, appointmentsPath),
      where('patientId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeAppt = onSnapshot(qAppt, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAppointments(data);
    }, (err) => handleFirestoreError(err, OperationType.LIST, appointmentsPath));

    const reportsPath = 'reports';
    const qReports = query(
      collection(db, reportsPath),
      where('patientId', '==', auth.currentUser.uid)
    );

    const unsubscribeReports = onSnapshot(qReports, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setReports(data);
    }, (err) => handleFirestoreError(err, OperationType.LIST, reportsPath));

    // Fetch notifications
    const notificationsPath = 'notifications';
    const qNotifications = query(
      collection(db, notificationsPath),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribeNotifications = onSnapshot(qNotifications, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotifications(data);
      setLoading(false);
    }, (err) => handleFirestoreError(err, OperationType.LIST, notificationsPath));

    return () => {
      unsubscribeDoctors();
      unsubscribeAppt();
      unsubscribeReports();
      unsubscribeNotifications();
    };
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <div id="dashboard-container" className="min-h-screen bg-medical-50 flex">
      {/* Dashboard Sidebar */}
      <aside className="hidden lg:flex w-72 bg-medical-900 text-white flex-col sticky top-0 h-screen">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-medical-400 rounded-xl flex items-center justify-center text-medical-900 font-bold text-xl">V</div>
            <span className="text-xl font-bold tracking-tight text-medical-50">VitalCare</span>
          </div>

          <div className="flex items-center gap-4 mb-10 p-4 bg-medical-800/50 rounded-2xl border border-medical-700/50">
            <div className="w-12 h-12 rounded-full bg-medical-100 flex items-center justify-center border-2 border-medical-400">
              <span className="text-medical-700 font-bold">{auth.currentUser?.displayName?.charAt(0) || 'U'}</span>
            </div>
            <div className="overflow-hidden">
              <p className="font-bold text-medical-50 truncate">{auth.currentUser?.displayName || 'User'}</p>
              <p className="text-[10px] text-medical-300 font-semibold tracking-wider uppercase">Standard Account</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  activeTab === item.id 
                    ? 'bg-medical-700 text-white shadow-lg shadow-black/10' 
                    : 'text-medical-100/70 hover:bg-medical-800/50 hover:text-white'
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8">
          <div className="bg-medical-800 rounded-2xl p-4 mb-6">
            <p className="text-xs text-medical-300 font-semibold uppercase tracking-wider mb-2">Admin Access</p>
            <p className="text-sm text-medical-50 mb-3">View the hospital management panel</p>
            <Link to="/admin" className="block w-full bg-medical-400 text-medical-900 py-3 rounded-xl font-bold text-xs text-center hover:bg-medical-300 transition-colors uppercase tracking-widest">
              Admin Login
            </Link>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-medical-200 hover:text-white transition-colors font-bold"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col min-h-screen">
        <header className="h-20 bg-white border-b border-medical-100 flex items-center justify-between px-8 lg:px-12">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Welcome back, {auth.currentUser?.displayName?.split(' ')[0] || 'User'}</h1>
            <p className="text-xs text-slate-500 font-medium">Patient ID: #VC-{auth.currentUser?.uid?.substring(0, 4).toUpperCase() || '8932'}</p>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveTab('notifications')}
              className="relative p-2 text-slate-400 hover:text-medical-600 transition-colors"
            >
              {notifications.filter(n => !n.read).length > 0 && (
                <div className="absolute top-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full text-[8px] flex items-center justify-center text-white font-bold">
                  {notifications.filter(n => !n.read).length}
                </div>
              )}
              <Bell className="h-6 w-6" />
            </button>
            <div className="hidden sm:flex items-center gap-3 pl-6 border-l border-medical-100">
              <Link 
                to="/booking"
                className="bg-medical-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-medical-700 transition-all text-sm shadow-lg shadow-medical-600/20"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </header>

        <div className="p-8 lg:p-12 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
          {activeTab === 'overview' && (
            <>
              {/* Left Columns - Overview Stats and Appointments */}
              <div className="lg:col-span-2 space-y-8">
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-medical-100 shadow-sm flex items-center gap-4">
                    <div className="bg-medical-50 w-12 h-12 rounded-2xl flex items-center justify-center text-medical-600 font-bold shrink-0">
                      <Activity className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Heart Rate</p>
                      <p className="text-xl font-bold text-slate-800">72 <span className="text-xs text-slate-400 font-medium lowercase">bpm</span></p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-medical-100 shadow-sm flex items-center gap-4">
                    <div className="bg-orange-50 w-12 h-12 rounded-2xl flex items-center justify-center text-orange-600 font-bold shrink-0">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Weight</p>
                      <p className="text-xl font-bold text-slate-800">165 <span className="text-xs text-slate-400 font-medium lowercase">lbs</span></p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-medical-100 shadow-sm flex items-center gap-4">
                    <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center text-blue-600 font-bold shrink-0">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Next Visit</p>
                      <p className="text-xl font-bold text-slate-800">{appointments.length > 0 ? '07' : '--'} <span className="text-xs text-slate-400 font-medium lowercase">days</span></p>
                    </div>
                  </div>
                </div>

                <section className="bg-white rounded-[32px] border border-medical-100 shadow-sm overflow-hidden">
                  <div className="p-8 border-b border-medical-50 flex items-center justify-between bg-white">
                    <h3 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Upcoming Appointments</h3>
                    <button onClick={() => setActiveTab('appointments')} className="text-medical-600 text-sm font-bold hover:underline">
                      View All History
                    </button>
                  </div>
                  <div className="divide-y divide-medical-50">
                    {appointments.length === 0 ? (
                      <div className="p-16 text-center">
                        <Calendar className="h-12 w-12 text-medical-100 mx-auto mb-4" />
                        <p className="text-slate-400 font-medium">No scheduled appointments.</p>
                      </div>
                    ) : (
                      appointments.slice(0, 3).map((appt) => (
                        <tr key={appt.id} className="text-sm">
                        <div key={appt.id} className="p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:bg-medical-50/30 transition-colors">
                          <div className="flex items-center gap-5">
                            <div className="bg-medical-100 h-12 w-12 rounded-2xl flex items-center justify-center overflow-hidden border border-medical-100">
                               <img src={`https://i.pravatar.cc/100?u=${appt.doctorId}`} alt="Doc" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-800">{doctors[appt.doctorId] || appt.doctorId}</p>
                              <p className="text-xs text-slate-500 font-medium">{appt.reason}</p>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-8">
                            <div>
                              <p className="text-sm font-bold text-slate-800">{appt.date}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{appt.time}</p>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              appt.status === 'Confirmed' || appt.status === 'Upcoming' ? 'bg-medical-100 text-medical-700' : 'bg-orange-100 text-orange-700'
                            }`}>
                              {appt.status}
                            </span>
                          </div>
                        </div>
                        </tr>
                      ))
                    )}
                  </div>
                </section>
              </div>

              {/* Right Column - Medical Reports Preview */}
              <div className="space-y-8">
                <section className="bg-white rounded-[32px] border border-medical-100 shadow-sm overflow-hidden h-full">
                  <div className="p-8 border-b border-medical-50 bg-medical-50/30">
                    <h3 className="text-lg font-bold text-slate-800 mb-1 uppercase tracking-tight">Medical Reports</h3>
                    <p className="text-[10px] text-medical-600 font-bold tracking-widest uppercase">Last 3 Months History</p>
                  </div>
                  <div className="p-6 space-y-4">
                    {reports.length === 0 ? (
                      <div className="p-12 text-center">
                        <FileText className="h-10 w-10 text-medical-100 mx-auto mb-3" />
                        <p className="text-slate-400 text-sm italic font-medium">No records found.</p>
                      </div>
                    ) : (
                      reports.slice(0, 4).map((report) => (
                        <div key={report.id} className="p-5 rounded-2xl border border-medical-50 bg-medical-50/10 hover:border-medical-200 hover:shadow-md transition-all group">
                          <div className="flex items-center justify-between mb-3 font-display">
                            <div className="bg-white p-2 rounded-xl border border-medical-100 group-hover:bg-medical-50 transition-colors shadow-sm">
                              <FileText className="h-5 w-5 text-medical-400 group-hover:text-medical-600" />
                            </div>
                            <a href={report.fileUrl} target="_blank" rel="noreferrer" className="p-2 text-slate-300 hover:text-medical-600 transition-colors">
                              <Download className="h-5 w-5" />
                            </a>
                          </div>
                          <h4 className="font-bold text-slate-800 text-sm mb-1">{report.title}</h4>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{report.date}</span>
                        </div>
                      ))
                    )}
                    
                    <button onClick={() => setActiveTab('reports')} className="w-full py-4 border border-medical-100 rounded-2xl text-medical-600 hover:bg-medical-50 transition-all font-bold text-xs uppercase tracking-widest mt-4">
                        View All Reports
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}

          {activeTab === 'notifications' && (
            <div className="lg:col-span-3 space-y-6">
              <section className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50">
                   <h3 className="text-xl font-bold text-slate-900">Notifications</h3>
                </div>
                <div className="divide-y divide-slate-50">
                  {notifications.length === 0 ? (
                    <div className="p-16 text-center">
                      <Bell className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                      <p className="text-slate-500 font-medium">No new notifications.</p>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div key={notif.id} className={`p-8 flex items-start gap-6 hover:bg-slate-50 transition-colors ${!notif.read ? 'bg-medical-50/20' : ''}`}>
                        <div className={`p-3 rounded-2xl ${notif.type === 'info' ? 'bg-blue-50 text-blue-600' : 'bg-medical-50 text-medical-600'}`}>
                           <Bell className="h-6 w-6" />
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-1">
                             <h4 className="font-bold text-slate-900">{notif.title}</h4>
                             <span className="text-xs text-slate-400">{notif.createdAt?.toDate ? notif.createdAt.toDate().toLocaleDateString() : 'Just now'}</span>
                          </div>
                          <p className="text-slate-600 text-sm">{notif.message}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>
          )}

          {(activeTab === 'appointments' || activeTab === 'reports') && (
             <div className="lg:col-span-3">
                <p className="p-20 text-center text-slate-400 italic">Full {activeTab} history view coming soon or check overview for latest entries.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  </main>
</div>
);
}
