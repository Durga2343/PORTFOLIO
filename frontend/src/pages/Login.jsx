import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, AlertCircle, Loader } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    setErrorMsg('');
    setIsSubmitting(true);
    
    const result = await login(data.email, data.password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setErrorMsg(result.message || 'Invalid email or password');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <GlassCard className="p-8 sm:p-10 shadow-purple-glow/5" glowEffect={true}>
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight">Welcome Back</h2>
            <p className="mt-2 text-sm text-light-text/60 dark:text-dark-text/60">
              Sign in to manage your portfolio site
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Error Message */}
            {errorMsg && (
              <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Email Field */}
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
                    ${errors.email 
                      ? 'border-red-500 focus:ring-red-500/50' 
                      : 'border-light-border dark:border-dark-border hover:border-primary-light/40 dark:hover:border-primary/40'
                    }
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

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold" htmlFor="password">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-semibold text-primary dark:text-primary-light hover:underline">
                  Forgot password?
                </Link>
              </div>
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
                    ${errors.password 
                      ? 'border-red-500 focus:ring-red-500/50' 
                      : 'border-light-border dark:border-dark-border hover:border-primary-light/40 dark:hover:border-primary/40'
                    }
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <Loader size={18} className="animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Footer Router link */}
          <div className="mt-8 text-center text-sm">
            <span className="text-light-text/60 dark:text-dark-text/60">New here? </span>
            <Link to="/signup" className="font-semibold text-primary dark:text-primary-light hover:underline">
              Create an account
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Login;
