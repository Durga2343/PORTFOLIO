import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, AlertCircle, CheckCircle2, Loader } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const ForgotPassword = () => {
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { email: '' }
  });

  const onSubmit = async (data) => {
    setStatus({ type: '', message: '' });
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5000/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email })
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setStatus({ type: 'success', message: 'If an account exists with that email, a reset link has been sent.' });
      } else {
        setStatus({ type: 'error', message: result.message || 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <GlassCard className="p-8 sm:p-10 shadow-purple-glow/5" glowEffect={true}>
          <div className="mb-6">
            <Link to="/login" className="inline-flex items-center text-sm font-medium text-light-text/60 hover:text-primary transition-colors">
              <ArrowLeft size={16} className="mr-1" /> Back to Login
            </Link>
          </div>
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Forgot Password</h2>
            <p className="mt-2 text-sm text-light-text/60 dark:text-dark-text/60">
              Enter your email and we'll send you a reset link
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {status.message && (
              <div className={`p-3.5 rounded-lg border text-sm flex items-start gap-2 ${
                status.type === 'success' 
                  ? 'bg-green-500/10 border-green-500/20 text-green-500' 
                  : 'bg-red-500/10 border-red-500/20 text-red-500'
              }`}>
                {status.type === 'success' ? <CheckCircle2 size={18} className="shrink-0 mt-0.5" /> : <AlertCircle size={18} className="shrink-0 mt-0.5" />}
                <span>{status.message}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-light-text/40 dark:text-dark-text/40">
                  <Mail size={18} />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="name@domain.com"
                  className={`
                    block w-full pl-10 pr-4 py-2.5 rounded-xl border transition-all text-sm
                    bg-light-bg/40 dark:bg-dark-bg/20
                    text-light-text dark:text-dark-text
                    focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light
                    ${errors.email ? 'border-red-500 focus:ring-red-500/50' : 'border-light-border dark:border-dark-border hover:border-primary-light/40 dark:hover:border-primary/40'}
                  `}
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                      message: 'Please enter a valid email address'
                    }
                  })}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.email.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || status.type === 'success'}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? <Loader size={18} className="animate-spin" /> : 'Send Reset Link'}
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};

export default ForgotPassword;
