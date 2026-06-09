import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Sparkles, Monitor, Layers, Eye, Smartphone } from 'lucide-react';
import GlassCard from '../components/GlassCard';

export const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen pt-20 flex flex-col items-center justify-between text-light-text dark:text-dark-text overflow-hidden">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 text-center flex-grow flex flex-col justify-center items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary-glow border border-primary-light/20 text-primary dark:text-primary-light mb-8 animate-pulse-slow">
          <Sparkles size={12} />
          Create Your Brand Today
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight mb-6">
          Build Your{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-light to-purple-300">
            Futuristic Developer Portfolio
          </span>{' '}
          in Minutes
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-light-text/75 dark:text-dark-text/75 max-w-2xl mb-10 leading-relaxed">
          The ultimate portfolio builder for developers. Choose glassmorphic layouts, add your skills, experiences, and projects, and generate an animated public website instantly.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20 justify-center">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light shadow-md dark:shadow-purple-glow/30 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-base"
            >
              Go to Dashboard
              <ArrowRight size={18} />
            </Link>
          ) : (
            <>
              <Link
                to="/signup"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light shadow-md dark:shadow-purple-glow/30 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-base"
              >
                Start Building Free
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/login"
                className="flex items-center justify-center px-8 py-4 rounded-xl font-semibold bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 hover:scale-[1.02] active:scale-[0.98] transition-all text-base"
              >
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-8">
          <GlassCard className="p-8 text-left" hoverEffect={true}>
            <div className="p-3 rounded-xl bg-primary-glow text-primary dark:text-primary-light w-fit mb-6">
              <Layers size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Futuristic Glassmorphism</h3>
            <p className="text-sm leading-relaxed text-light-text/75 dark:text-dark-text/75">
              Stunning visual effects including frosted backdrops, glowing outlines, and floating particles designed to leave a lasting impact.
            </p>
          </GlassCard>

          <GlassCard className="p-8 text-left" hoverEffect={true}>
            <div className="p-3 rounded-xl bg-primary-glow text-primary dark:text-primary-light w-fit mb-6">
              <Eye size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Real-time Live Preview</h3>
            <p className="text-sm leading-relaxed text-light-text/75 dark:text-dark-text/75">
              Edit personal descriptions, change color styling, and add experience logs with a responsive side-by-side builder panel.
            </p>
          </GlassCard>

          <GlassCard className="p-8 text-left" hoverEffect={true}>
            <div className="p-3 rounded-xl bg-primary-glow text-primary dark:text-primary-light w-fit mb-6">
              <Monitor size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Instant Hosting & Page URL</h3>
            <p className="text-sm leading-relaxed text-light-text/75 dark:text-dark-text/75">
              Publish with one click. Get your dedicated link accessible to recruiters globally with fast load times and clean routing.
            </p>
          </GlassCard>
        </div>
      </div>

      {/* Responsive Preview Showcase section */}
      <div className="w-full bg-light-bg/40 dark:bg-dark-bg/40 border-t border-light-border dark:border-dark-border py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-xs font-bold tracking-widest text-primary dark:text-primary-light uppercase">
            <Smartphone size={14} /> Full Cross-Device Support
          </div>
          <p className="text-sm text-light-text/60 dark:text-dark-text/60 max-w-md mx-auto">
            Optimized layouts perfectly scale across desktop viewports, tablet containers, and mobile displays.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
