import { useState, useEffect, FormEvent } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Calendar as CalendarIcon, Clock, User, MessageCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, OperationType, handleFirestoreError } from '../lib/firebase';

const doctorsData = [
  { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Cardiologist' },
  { id: '2', name: 'Dr. Michael Chen', specialty: 'Neurologist' },
  { id: '3', name: 'Dr. Emily Williams', specialty: 'Pediatrician' },
  { id: '4', name: 'Dr. James Anderson', specialty: 'Orthopedic Surgeon' },
  { id: '5', name: 'Dr. Lisa Thompson', specialty: 'Dermatologist' },
  { id: '6', name: 'Dr. Robert Miller', specialty: 'Oncologist' }
];

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'
];

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [bookingData, setBookingData] = useState({
    doctorId: searchParams.get('doctorId') || '',
    date: '',
    time: '',
    reason: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      setError('Please login to book an appointment');
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');
    
    const path = 'appointments';
    try {
      const apptRef = await addDoc(collection(db, path), {
        patientId: auth.currentUser.uid,
        doctorId: bookingData.doctorId,
        date: bookingData.date,
        time: bookingData.time,
        reason: bookingData.reason,
        status: 'Upcoming',
        createdAt: serverTimestamp()
      });

      // Create notification
      await addDoc(collection(db, 'notifications'), {
        userId: auth.currentUser.uid,
        title: 'Appointment Booked',
        message: `Your appointment with ${selectedDoctor?.name || 'the specialist'} on ${bookingData.date} at ${bookingData.time} has been successfully booked.`,
        type: 'info',
        read: false,
        createdAt: serverTimestamp(),
        referenceId: apptRef.id
      });

      setSuccess(true);
    } catch (err: any) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setLoading(false);
    }
  };

  const selectedDoctor = doctorsData.find(d => d.id === bookingData.doctorId);

  return (
    <div id="booking-page" className="bg-medical-50 min-h-screen pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-slate-800 mb-4 tracking-tight">Book an Appointment</h1>
          <p className="text-slate-500 font-medium italic">Quickly schedule your visit with our specialized doctors.</p>
        </div>

        <div className="bg-white rounded-[40px] shadow-2xl shadow-medical-600/5 overflow-hidden border border-medical-100">
          <AnimatePresence mode="wait">
            {!success ? (
              <motion.div
                key="booking-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-8 lg:p-14"
              >
                <form onSubmit={handleSubmit} className="space-y-10">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-5 rounded-2xl text-xs font-bold uppercase tracking-wider border border-red-100">
                      {error}
                    </div>
                  )}
                  {/* Doctor Selection */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                      Choose Specialist
                    </label>
                    <select
                      required
                      value={bookingData.doctorId}
                      onChange={(e) => setBookingData({ ...bookingData, doctorId: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all appearance-none cursor-pointer text-sm"
                    >
                      <option value="">Select a doctor...</option>
                      {doctorsData.map(doc => (
                        <option key={doc.id} value={doc.id}>{doc.name} • {doc.specialty}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    {/* Date Picker */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                        Select Date
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={bookingData.date}
                        onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                        className="w-full px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm"
                      />
                    </div>

                    {/* Time Selection */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                        Preferred Time
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.slice(0, 9).map(time => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setBookingData({ ...bookingData, time })}
                            className={`py-3 px-1 text-[10px] font-bold rounded-xl transition-all uppercase tracking-tighter ${
                              bookingData.time === time
                                ? 'bg-medical-600 text-white shadow-lg shadow-medical-600/20'
                                : 'bg-medical-50 text-slate-500 hover:bg-medical-100'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
                      Reason for Visit
                    </label>
                    <textarea
                      required
                      placeholder="Briefly describe your symptoms..."
                      rows={4}
                      value={bookingData.reason}
                      onChange={(e) => setBookingData({ ...bookingData, reason: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all resize-none text-sm placeholder:text-slate-300"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !bookingData.doctorId || !bookingData.date || !bookingData.time}
                    className="w-full bg-medical-600 text-white py-5 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-medical-700 transition-all shadow-2xl shadow-medical-600/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {loading ? (
                      <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Confirm Booking
                        <CheckCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 lg:p-20 text-center"
              >
                <div className="w-24 h-24 bg-medical-100 text-medical-600 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-lg shadow-medical-600/10">
                  <CheckCircle className="h-12 w-12" />
                </div>
                <h2 className="text-3xl font-display font-bold text-slate-800 mb-6 tracking-tight">Appointment Secured!</h2>
                <p className="text-slate-500 text-lg mb-12 max-w-md mx-auto font-medium">
                  Your visit with <span className="font-bold text-medical-600">{selectedDoctor?.name}</span> is scheduled for 
                  <span className="font-bold text-slate-800"> {bookingData.date}</span> at <span className="font-bold text-slate-800">{bookingData.time}</span>.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/dashboard"
                    className="bg-medical-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-medical-700 transition-all shadow-xl shadow-medical-600/20 uppercase tracking-widest text-xs"
                  >
                    Dashboard Portal
                  </Link>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setBookingData({ doctorId: '', date: '', time: '', reason: '' });
                    }}
                    className="bg-white text-slate-800 px-10 py-4 rounded-2xl font-bold border border-medical-100 hover:bg-medical-50 transition-all uppercase tracking-widest text-xs shadow-sm"
                  >
                    New Booking
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="mt-8 text-center text-sm text-slate-500">
          <p>By confirming, you agree to our terms of service and privacy policy.</p>
        </div>
      </div>
    </div>
  );
}
