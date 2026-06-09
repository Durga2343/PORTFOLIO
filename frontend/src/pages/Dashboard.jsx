import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { 
  FileEdit, 
  ExternalLink, 
  Copy, 
  Check, 
  Code, 
  Briefcase, 
  FolderGit2, 
  User, 
  Calendar,
  AlertCircle,
  Loader
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

export const Dashboard = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/portfolio`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (data.success) {
          setPortfolio(data.data);
        } else {
          setError(data.message || 'Failed to load portfolio stats');
        }
      } catch (err) {
        console.error('Error fetching dashboard portfolio:', err);
        setError('Connection error with the server');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchPortfolio();
    }
  }, [token]);

  const getPublicUrl = () => {
    if (!user) return '';
    return `${window.location.origin}/p/${user.username}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getPublicUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size={36} className="animate-spin text-primary dark:text-primary-light" />
      </div>
    );
  }

  const skillsCount = portfolio?.skills?.length || 0;
  const projectsCount = portfolio?.projects?.length || 0;
  const experienceCount = portfolio?.experience?.length || 0;
  const fullName = portfolio?.personalInfo?.fullName || user?.username || 'Developer';
  const jobTitle = portfolio?.personalInfo?.title || 'Web Developer';
  const bio = portfolio?.personalInfo?.bio || 'No bio added yet.';

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-light-text dark:text-dark-text">
      {/* Title Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Dashboard</h1>
          <p className="text-sm text-light-text/60 dark:text-dark-text/60">
            Welcome back, <span className="text-primary dark:text-primary-light font-bold">{user?.username}</span>! Manage your online portfolio here.
          </p>
        </div>
        <Link
          to="/builder"
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light shadow-md dark:shadow-purple-glow/20 transition-all hover:scale-[1.02] active:scale-[0.98] w-fit"
        >
          <FileEdit size={16} />
          Edit Portfolio
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Share Link Row */}
      <GlassCard className="p-6 mb-8" glowEffect={true}>
        <h3 className="text-lg font-bold mb-2">Your Live Portfolio Link</h3>
        <p className="text-xs text-light-text/60 dark:text-dark-text/60 mb-4">
          Recruiters and clients can view your animated public portfolio at this URL:
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-grow flex items-center px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm font-mono overflow-x-auto truncate">
            {getPublicUrl()}
          </div>
          <div className="flex gap-2">
            <button
              onClick={copyToClipboard}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 font-semibold transition-all cursor-pointer grow sm:grow-0"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-green-500" />
                  <span className="text-green-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy</span>
                </>
              )}
            </button>
            <a
              href={`/p/${user?.username}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white bg-primary hover:bg-primary-light font-semibold transition-all shadow-md dark:shadow-purple-glow/20 grow sm:grow-0"
            >
              <ExternalLink size={16} />
              <span>Launch</span>
            </a>
          </div>
        </div>
      </GlassCard>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6 flex items-center gap-5" hoverEffect={true}>
          <div className="p-4 rounded-xl bg-primary-glow text-primary dark:text-primary-light">
            <Code size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">{skillsCount}</div>
            <div className="text-xs text-light-text/60 dark:text-dark-text/60 font-semibold uppercase tracking-wider">
              Skills Configured
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center gap-5" hoverEffect={true}>
          <div className="p-4 rounded-xl bg-primary-glow text-primary dark:text-primary-light">
            <FolderGit2 size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">{projectsCount}</div>
            <div className="text-xs text-light-text/60 dark:text-dark-text/60 font-semibold uppercase tracking-wider">
              Projects Added
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center gap-5" hoverEffect={true}>
          <div className="p-4 rounded-xl bg-primary-glow text-primary dark:text-primary-light">
            <Briefcase size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">{experienceCount}</div>
            <div className="text-xs text-light-text/60 dark:text-dark-text/60 font-semibold uppercase tracking-wider">
              Experiences Listed
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Portfolio Info Preview Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <GlassCard className="p-6 h-full">
            <h3 className="text-xl font-bold mb-4 border-b border-light-border dark:border-dark-border pb-3 flex items-center gap-2">
              <User size={18} className="text-primary dark:text-primary-light" />
              Profile Details
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-3">
                <span className="font-semibold text-light-text/60 dark:text-dark-text/60">Display Name:</span>
                <span className="col-span-2 font-medium">{fullName}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold text-light-text/60 dark:text-dark-text/60">Job Title:</span>
                <span className="col-span-2 font-medium">{jobTitle}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold text-light-text/60 dark:text-dark-text/60">Location:</span>
                <span className="col-span-2 font-medium">{portfolio?.personalInfo?.location || 'Not Specified'}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold text-light-text/60 dark:text-dark-text/60">Bio Summary:</span>
                <span className="col-span-2 leading-relaxed text-light-text/80 dark:text-dark-text/80">{bio}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="font-semibold text-light-text/60 dark:text-dark-text/60">Theme:</span>
                <span className="col-span-2 font-medium flex items-center gap-2">
                  <span 
                    className="w-3.5 h-3.5 rounded-full inline-block border border-light-border dark:border-dark-border"
                    style={{ backgroundColor: portfolio?.customization?.themeColor || '#6D28D9' }}
                  />
                  {portfolio?.customization?.themeColor || '#6D28D9'} ({portfolio?.customization?.templateStyle || 'futuristic'})
                </span>
              </div>
            </div>
          </GlassCard>
        </div>

        <div>
          <GlassCard className="p-6 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-4 border-b border-light-border dark:border-dark-border pb-3 flex items-center gap-2">
                <Calendar size={18} className="text-primary dark:text-primary-light" />
                Latest Updates
              </h3>
              <p className="text-xs text-light-text/60 dark:text-dark-text/60 leading-relaxed mb-4">
                Your portfolio site was last synchronized with our database servers on:
              </p>
              <div className="p-4 rounded-xl bg-light-bg/40 dark:bg-dark-bg/25 border border-light-border dark:border-dark-border text-sm font-semibold mb-6">
                {portfolio?.updatedAt 
                  ? new Date(portfolio.updatedAt).toLocaleString() 
                  : 'Never Updated'}
              </div>
            </div>
            
            <Link
              to="/builder"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 transition-all font-semibold"
            >
              <FileEdit size={16} />
              Open Builder Form
            </Link>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
