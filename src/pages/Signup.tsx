import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, UserPlus, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const usersPath = 'users';
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: formData.name });

      // Create Firestore profile
      await setDoc(doc(db, usersPath, user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: formData.name,
        role: 'patient',
        createdAt: serverTimestamp()
      });

      navigate('/dashboard');
    } catch (err: any) {
      // Check if it's a Firestore error
      if (err.code?.startsWith('permission-denied')) {
        try {
          handleFirestoreError(err, OperationType.WRITE, usersPath);
        } catch (finalErr: any) {
          setError(finalErr.message);
        }
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="signup-page" className="min-h-screen flex flex-col lg:flex-row bg-medical-50">
      {/* Left side: Image/Promotion */}
      <div className="hidden lg:block w-1/2 bg-medical-700 relative overflow-hidden order-last lg:order-first">
        <img
          src="https://images.unsplash.com/photo-1581594693702-fbdc51b2ad46?auto=format&fit=crop&q=80&w=1200"
          alt="Healthcare professional with child"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-medical-900/90 via-medical-800/20 to-transparent"></div>
        
        <div className="absolute bottom-20 left-20 right-20 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-4xl font-display font-bold mb-8 tracking-tighter italic leading-none">
              Compassionate Care,<br />Modern Solutions.
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20">
                <ShieldCheck className="h-6 w-6 text-medical-200" />
                <p className="font-bold text-sm uppercase tracking-widest">Secured Records</p>
              </div>
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20">
                <UserPlus className="h-6 w-6 text-medical-200" />
                <p className="font-bold text-sm uppercase tracking-widest">Top Specialists</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        <div className="max-w-md w-full bg-white p-10 lg:p-14 rounded-[40px] shadow-2xl shadow-medical-600/5 border border-medical-100">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-10 text-center lg:text-left"
          >
            <h1 className="text-4xl font-display font-bold text-slate-800 mb-4 tracking-tighter">Get Started</h1>
            <p className="text-slate-500 font-medium leading-relaxed">
              Register now to take full control of your health journey.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-5 rounded-2xl text-[10px] font-bold uppercase tracking-widest border border-red-100 italic">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Full Identity</label>
              <input
                type="text"
                required
                placeholder="Jane Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm shadow-sm placeholder:text-slate-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Terminal</label>
              <input
                type="email"
                required
                placeholder="jane@vitalcare.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm shadow-sm placeholder:text-slate-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Access Key</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm shadow-sm placeholder:text-slate-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Confirm Key</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full px-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm shadow-sm placeholder:text-slate-300"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-medical-600 text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-medical-700 transition-all shadow-2xl shadow-medical-600/20 flex items-center justify-center gap-3 disabled:opacity-50 mt-6"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>Establish Account <UserPlus className="h-4 w-4" /></>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-medical-50 text-center text-sm">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              Already a member?{' '}
              <Link to="/login" className="text-medical-600 hover:text-medical-700 underline underline-offset-4">
                Sign In Portal
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
