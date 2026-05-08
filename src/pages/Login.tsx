import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="login-page" className="min-h-screen flex flex-col lg:flex-row bg-medical-50">
      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        <div className="max-w-md w-full bg-white p-10 lg:p-14 rounded-[40px] shadow-2xl shadow-medical-600/5 border border-medical-100">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12 text-center lg:text-left"
          >
            <h1 className="text-4xl font-display font-bold text-slate-800 mb-4 tracking-tighter">Welcome Back</h1>
            <p className="text-slate-500 font-medium leading-relaxed">
              Access your patient portal to manage appointments and records.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-50 text-red-600 p-5 rounded-2xl text-[10px] font-bold uppercase tracking-widest border border-red-100">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Email Identification</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@vitalcare.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm shadow-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secret Access Key</label>
                <a href="#" className="text-[10px] font-bold text-medical-600 hover:text-medical-700 uppercase tracking-widest">Forgot?</a>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-medical-400 bg-medical-50 text-slate-800 font-bold transition-all text-sm shadow-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-medical-600 text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-medical-700 transition-all shadow-2xl shadow-medical-600/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                 <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Sign In Portal'
              )} <LogIn className="h-5 w-5" />
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-medical-50 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
              New to VitalCare?{' '}
              <Link to="/signup" className="text-medical-600 hover:text-medical-700 underline underline-offset-4">
                Register Account
              </Link>
            </p>
          </div>
        </div>
        
        {/* Subtle decorative circle */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-medical-50 rounded-full blur-3xl -z-10 opacity-60"></div>
      </div>

      {/* Right side: Image/Promotion */}
      <div className="hidden lg:block w-1/2 bg-medical-700 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200"
          alt="Medical consultation"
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
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl w-fit mb-6">
              <ArrowRight className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-4xl font-display font-bold mb-6 italic leading-tight">
              "Healing is a matter of time, but it is sometimes also a matter of opportunity."
            </h2>
            <div className="flex items-center gap-3">
              <div className="h-0.5 w-12 bg-white/50"></div>
              <p className="text-lg font-medium opacity-90">Hippocrates</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
