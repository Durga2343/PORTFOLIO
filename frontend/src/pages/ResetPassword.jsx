import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, ArrowLeft, AlertCircle, CheckCircle2, Loader } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();
  
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: { password: '', confirmPassword: '' }
  });

  const password = watch('password');

  const onSubmit = async (data) => {
    setStatus({ type: '', message: '' });
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5000/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: data.password })
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setStatus({ type: 'success', message: 'Password has been reset successfully.' });
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        setStatus({ type: 'error', message: result.message || 'Invalid or expired token.' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <GlassCard className="p-8 max-w-md w-full text-center">
          <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-bold mb-2">Invalid Reset Link</h2>
          <p className="text-light-text/60 dark:text-dark-text/60 mb-6">
            The password reset link is invalid or missing the token. Please request a new link.
          </p>
          <Link to="/forgot-password" className="text-primary hover:underline font-semibold">
            Request new link
          </Link>
        </GlassCard>
      </div>
    );
  }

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
            <h2 className="text-3xl font-extrabold tracking-tight">Reset Password</h2>
            <p className="mt-2 text-sm text-light-text/60 dark:text-dark-text/60">
              Create a new secure password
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
              <label className="block text-sm font-semibold mb-2" htmlFor="password">
                New Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-light-text/40 dark:text-dark-text/40">
                  <Lock size={18} />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className={`
                    block w-full pl-10 pr-4 py-2.5 rounded-xl border transition-all text-sm
                    bg-light-bg/40 dark:bg-dark-bg/20
                    text-light-text dark:text-dark-text
                    focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light
                    ${errors.password ? 'border-red-500 focus:ring-red-500/50' : 'border-light-border dark:border-dark-border hover:border-primary-light/40'}
                  `}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                />
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-light-text/40 dark:text-dark-text/40">
                  <Lock size={18} />
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  className={`
                    block w-full pl-10 pr-4 py-2.5 rounded-xl border transition-all text-sm
                    bg-light-bg/40 dark:bg-dark-bg/20
                    text-light-text dark:text-dark-text
                    focus:outline-none focus:ring-2 focus:ring-primary-light/50 focus:border-primary-light
                    ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500/50' : 'border-light-border dark:border-dark-border hover:border-primary-light/40'}
                  `}
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: value => value === password || 'Passwords do not match'
                  })}
                />
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || status.type === 'success'}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? <Loader size={18} className="animate-spin" /> : 'Reset Password'}
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};

export default ResetPassword;
