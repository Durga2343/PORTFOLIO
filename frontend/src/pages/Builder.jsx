import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth, API_BASE_URL } from '../context/AuthContext';
import { 
  Plus, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  Upload, 
  Sparkles, 
  MonitorPlay, 
  Settings,
  Image as ImageIcon,
  Loader,
  AlertCircle,
  Award,
  Trophy,
  FileText
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import StepProgressBar from '../components/StepProgressBar';

// Scaled down preview component that renders inside the builder
const LivePreview = ({ data, themeColor, templateStyle }) => {
  const primaryColor = themeColor || '#6D28D9';
  const isMinimal = templateStyle === 'minimalist';
  const name = data?.personalInfo?.fullName || 'Your Name';
  const title = data?.personalInfo?.title || 'Creative Developer';
  const bio = data?.personalInfo?.bio || 'Introduce yourself to the world here...';
  const location = data?.personalInfo?.location || 'San Francisco, CA';
  const avatarUrl = data?.personalInfo?.avatarUrl 
    ? (data.personalInfo.avatarUrl.startsWith('http') ? data.personalInfo.avatarUrl : `http://localhost:5000${data.personalInfo.avatarUrl}`)
    : '';

  return (
    <div className="w-full h-full bg-[#030014] text-[#f3f4f6] rounded-xl overflow-y-auto p-6 font-sans relative border border-white/5 select-none">
      {/* Glow Effects */}
      <div 
        className="absolute top-0 left-1/4 w-40 h-40 rounded-full blur-[80px] -z-10 opacity-30 transition-all duration-500" 
        style={{ backgroundColor: primaryColor }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-40 h-40 rounded-full blur-[80px] -z-10 opacity-20 transition-all duration-500" 
        style={{ backgroundColor: primaryColor }}
      />

      {/* Hero Block */}
      <div className={`flex flex-col items-center text-center mt-4 mb-8 ${isMinimal ? 'items-start text-left border-l-2 pl-4' : ''}`} style={{ borderColor: primaryColor }}>
        {avatarUrl ? (
          <img 
            src={avatarUrl} 
            alt="Avatar" 
            className="w-20 h-20 rounded-full object-cover border-2 mb-4 transition-all" 
            style={{ borderColor: primaryColor, boxShadow: `0 0 10px ${primaryColor}40` }}
          />
        ) : (
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center border-2 mb-4 bg-white/5" 
            style={{ borderColor: primaryColor }}
          >
            <ImageIcon size={28} className="text-white/40" />
          </div>
        )}
        <h2 className="text-2xl font-bold tracking-tight">{name}</h2>
        <h3 className="text-sm font-semibold mt-1" style={{ color: primaryColor }}>{title}</h3>
        <p className="text-xs text-white/50 mt-1">{location}</p>
        <p className="text-xs text-white/70 mt-3 max-w-sm leading-relaxed">{bio}</p>
      </div>

      {/* Skills Block */}
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: primaryColor }}>Skills</h4>
        <div className="flex flex-wrap gap-1.5">
          {data?.skills && data.skills.length > 0 ? (
            data.skills.map((skill, i) => (
              <span 
                key={i} 
                className="text-[10px] px-2 py-0.5 rounded-full border bg-white/5 border-white/10 text-white/90"
              >
                {skill}
              </span>
            ))
          ) : (
            <span className="text-[10px] text-white/35 italic">No skills added yet</span>
          )}
        </div>
      </div>

      {/* Experience Block */}
      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider mb-2.5" style={{ color: primaryColor }}>Experience</h4>
        <div className="space-y-3.5">
          {data?.experience && data.experience.length > 0 ? (
            data.experience.map((exp, i) => (
              <div key={i} className="border-l border-white/10 pl-3 py-0.5 relative">
                <div className="absolute w-2 h-2 rounded-full -left-[4.5px] top-1.5" style={{ backgroundColor: primaryColor }} />
                <h5 className="text-xs font-bold text-white/90">{exp.role} <span className="font-normal text-white/50">at {exp.company || 'Company'}</span></h5>
                <span className="text-[9px] text-white/40 block mt-0.5">{exp.startDate} - {exp.endDate}</span>
                <p className="text-[10px] text-white/60 mt-1.5 leading-relaxed">{exp.description}</p>
              </div>
            ))
          ) : (
            <span className="text-[10px] text-white/35 italic">No work history listed</span>
          )}
        </div>
      </div>

      {/* Projects Block */}
      <div className="mb-4">
        <h4 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: primaryColor }}>Projects</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {data?.projects && data.projects.length > 0 ? (
            data.projects.map((proj, i) => {
              const projImg = proj.imageUrl
                ? (proj.imageUrl.startsWith('http') ? proj.imageUrl : `http://localhost:5000${proj.imageUrl}`)
                : '';
              return (
                <div key={i} className="rounded-lg border border-white/5 bg-white/[0.02] p-2.5 flex flex-col justify-between hover:border-white/10 transition-all">
                  <div>
                    {projImg && (
                      <img 
                        src={projImg} 
                        alt={proj.title} 
                        className="w-full h-16 object-cover rounded-md mb-2 border border-white/5" 
                      />
                    )}
                    <h5 className="text-xs font-bold text-white/90">{proj.title}</h5>
                    <p className="text-[10px] text-white/50 mt-1 leading-snug truncate-2-lines line-clamp-2">{proj.description}</p>
                  </div>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {proj.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="text-[8px] px-1 rounded-sm bg-white/5 text-white/70">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <span className="text-[10px] text-white/35 italic col-span-2">No projects added yet</span>
          )}
        </div>
      </div>
    </div>
  );
};

export const Builder = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingProjIdx, setUploadingProjIdx] = useState(null);
  const [uploadingCertIdx, setUploadingCertIdx] = useState(null);
  const [uploadingAchIdx, setUploadingAchIdx] = useState(null);
  const [uploadingToolIdx, setUploadingToolIdx] = useState(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview' on mobile

  const { register, control, handleSubmit, setValue, watch, reset, trigger, formState: { errors } } = useForm({
    defaultValues: {
      personalInfo: { fullName: '', title: '', bio: '', avatarUrl: '', location: '', resumeUrl: '' },
      skills: [],
      tools: [],
      projects: [],
      experience: [],
      certifications: [],
      achievements: [],
      socialLinks: { github: '', linkedin: '', twitter: '', portfolio: '', email: '' },
      customization: { themeColor: '#6D28D9', templateStyle: 'futuristic' }
    }
  });

  // Watch values for real-time preview
  const formValues = watch();

  // Calculate dynamic completion status for each step
  const isStep1Valid = !!formValues.personalInfo?.fullName && !!formValues.personalInfo?.title;
  const isStep2Valid = formValues.skills && formValues.skills.length > 0;
  const isStep3Valid = formValues.experience && formValues.experience.length > 0 && formValues.experience.every(exp => !!exp.company && !!exp.role && !!exp.startDate);
  const isStep4Valid = formValues.projects && formValues.projects.length > 0 && formValues.projects.every(proj => !!proj.title && !!proj.description);
  const isStep5Valid = !!formValues.socialLinks?.github && !!formValues.socialLinks?.email;
  const isStep6Valid = (formValues.certifications && formValues.certifications.length > 0) || (formValues.achievements && formValues.achievements.length > 0);

  const completedSteps = [isStep1Valid, isStep2Valid, isStep3Valid, isStep4Valid, isStep5Valid, isStep6Valid];

  const handleNextStep = async () => {
    setErrorMsg('');
    
    if (step === 1) {
      const isValid = await trigger(['personalInfo.fullName', 'personalInfo.title']);
      if (!isValid) {
        setErrorMsg('Please fill in all required profile details.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formValues.skills || formValues.skills.length === 0) {
        setErrorMsg('Please add at least one skill to proceed.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (formValues.experience && formValues.experience.length > 0) {
        const isValid = await trigger('experience');
        if (!isValid) {
          setErrorMsg('Please complete all experience details or delete the empty role.');
          return;
        }
      }
      setStep(4);
    } else if (step === 4) {
      if (formValues.projects && formValues.projects.length > 0) {
        const isValid = await trigger('projects');
        if (!isValid) {
          setErrorMsg('Please complete all project details or delete the empty project.');
          return;
        }
      }
      setStep(5);
    } else if (step === 5) {
      setStep(6);
    }
  };

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    control,
    name: 'experience'
  });

  const { fields: projFields, append: appendProj, remove: removeProj } = useFieldArray({
    control,
    name: 'projects'
  });

  const { fields: certFields, append: appendCert, remove: removeCert } = useFieldArray({
    control,
    name: 'certifications'
  });

  const { fields: achFields, append: appendAch, remove: removeAch } = useFieldArray({
    control,
    name: 'achievements'
  });

  const { fields: toolFields, append: appendTool, remove: removeTool } = useFieldArray({
    control,
    name: 'tools'
  });

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/portfolio`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success && data.data) {
          reset(data.data);
        }
      } catch (err) {
        console.error('Error fetching builder details:', err);
        setErrorMsg('Could not fetch portfolio data.');
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchPortfolio();
  }, [token, reset]);

  // Image Upload helper
  const handleImageUpload = async (file, type, index = null) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      if (type === 'avatar') setUploadingAvatar(true);
      else if (type === 'certification') setUploadingCertIdx(index);
      else if (type === 'achievement') setUploadingAchIdx(index);
      else if (type === 'tool') setUploadingToolIdx(index);
      else setUploadingProjIdx(index);

      const response = await fetch(`${API_BASE_URL}/portfolio/upload`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        if (type === 'avatar') {
          setValue('personalInfo.avatarUrl', data.url);
        } else if (type === 'project' && index !== null) {
          setValue(`projects.${index}.imageUrl`, data.url);
        } else if (type === 'certification' && index !== null) {
          setValue(`certifications.${index}.imageUrl`, data.url);
        } else if (type === 'achievement' && index !== null) {
          setValue(`achievements.${index}.proofImageUrl`, data.url);
        } else if (type === 'tool' && index !== null) {
          setValue(`tools.${index}.logoUrl`, data.url);
        }
      } else {
        alert(data.message || 'Image upload failed');
      }
    } catch (err) {
      console.error('Upload image failure:', err);
      alert('Error uploading image');
    } finally {
      setUploadingAvatar(false);
      setUploadingProjIdx(null);
      setUploadingCertIdx(null);
      setUploadingAchIdx(null);
      setUploadingToolIdx(null);
    }
  };

  // Resume PDF Upload helper
  const handleResumeUpload = async (file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append('resume', file);
    try {
      setUploadingResume(true);
      const response = await fetch(`${API_BASE_URL}/portfolio/upload-resume`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setValue('personalInfo.resumeUrl', data.url);
      } else {
        alert(data.message || 'Resume upload failed');
      }
    } catch (err) {
      console.error('Resume upload failure:', err);
      alert('Error uploading resume');
    } finally {
      setUploadingResume(false);
    }
  };

  // Add Skill Tag
  const handleAddSkill = (e) => {
    e.preventDefault();
    const tag = skillInput.trim();
    if (!tag) return;
    
    const currentSkills = formValues.skills || [];
    if (!currentSkills.includes(tag)) {
      setValue('skills', [...currentSkills, tag]);
    }
    setSkillInput('');
  };

  const handleRemoveSkill = (tagToRemove) => {
    const currentSkills = formValues.skills || [];
    setValue('skills', currentSkills.filter(s => s !== tagToRemove));
  };

  // Submit Portfolio
  const onSubmit = async (data) => {
    setIsSaving(true);
    setErrorMsg('');
    setSaveSuccess(false);

    try {
      const response = await fetch(`${API_BASE_URL}/portfolio`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      const resData = await response.json();
      if (resData.success) {
        setSaveSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setSaveSuccess(false), 4000);
      } else {
        setErrorMsg(resData.message || 'Failed to save changes.');
      }
    } catch (err) {
      console.error('Error saving portfolio:', err);
      setErrorMsg('Server connection failure.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size={36} className="animate-spin text-primary dark:text-primary-light" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-light-text dark:text-dark-text flex flex-col">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between py-4 mb-4 border-b border-light-border dark:border-dark-border gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Portfolio Builder</h1>
          <p className="text-xs text-light-text/60 dark:text-dark-text/60 mt-1">
            Complete the 6 steps to create and host your developer portfolio.
          </p>
        </div>
        <button
          onClick={handleSubmit(onSubmit, (err) => console.log('Validation Errors:', err))}
          disabled={isSaving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20 disabled:opacity-50 cursor-pointer text-sm self-end sm:self-auto"
        >
          {isSaving ? <Loader size={16} className="animate-spin" /> : <Save size={16} />}
          <span>{isSaving ? 'Saving...' : 'Save Portfolio'}</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 mb-6 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm flex items-center gap-2">
          <Sparkles size={18} className="shrink-0" />
          <div>
            <span className="font-bold">Success!</span> Portfolio saved successfully. You can view your updated portfolio at{' '}
            <a href={`/p/${formValues?.personalInfo?.fullName}`} target="_blank" rel="noreferrer" className="underline font-semibold">
              Live Preview
            </a>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
          <AlertCircle size={18} className="shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <div className="p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
          <AlertCircle size={18} className="shrink-0" />
          <div>
            <span className="font-bold">Cannot Publish:</span> Please fill in all required fields. Look for red error highlight states in previous steps.
          </div>
        </div>
      )}

      {/* Mobile Toggle Tabs */}
      <div className="lg:hidden flex border-b border-light-border dark:border-dark-border mb-6">
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'edit'
              ? 'border-primary text-primary dark:text-primary-light'
              : 'border-transparent text-light-text/50 dark:text-dark-text/50'
          }`}
        >
          <Settings size={16} />
          Edit Form
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-all ${
            activeTab === 'preview'
              ? 'border-primary text-primary dark:text-primary-light'
              : 'border-transparent text-light-text/50 dark:text-dark-text/50'
          }`}
        >
          <MonitorPlay size={16} />
          Live Preview
        </button>
      </div>

      {/* Grid Layout (Form / Preview) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow pb-12">
        {/* Left Side: Form wizard steps */}
        <div className={`lg:col-span-7 flex flex-col justify-between ${activeTab === 'edit' ? 'block' : 'hidden lg:block'}`}>
          <div className="space-y-6">
            <StepProgressBar currentStep={step} completedSteps={completedSteps} />

            <GlassCard className="p-6 sm:p-8" glowEffect={true}>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                {/* STEP 1: PERSONAL DETAILS */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold border-b border-light-border dark:border-dark-border pb-2">Profile & Persona</h3>
                    
                    {/* Avatar Upload */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 py-2">
                      <div className="w-20 h-20 rounded-full border-2 border-primary/50 relative overflow-hidden bg-light-bg/40 dark:bg-dark-bg/25 flex items-center justify-center">
                        {formValues.personalInfo.avatarUrl ? (
                          <img 
                            src={formValues.personalInfo.avatarUrl.startsWith('http') ? formValues.personalInfo.avatarUrl : `http://localhost:5000${formValues.personalInfo.avatarUrl}`} 
                            alt="Preview" 
                            className="w-full h-full object-cover" 
                          />
                        ) : (
                          <ImageIcon size={28} className="text-light-text/30 dark:text-dark-text/30" />
                        )}
                        {uploadingAvatar && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <Loader size={16} className="animate-spin text-white" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-1.5 text-center sm:text-left">
                        <label className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 font-semibold text-xs cursor-pointer w-fit mx-auto sm:mx-0">
                          <Upload size={14} />
                          Upload Photo
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={(e) => handleImageUpload(e.target.files[0], 'avatar')} 
                            className="hidden" 
                          />
                        </label>
                        <p className="text-[10px] text-light-text/50 dark:text-dark-text/50">PNG, JPG or WebP. Max 5MB.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Full Name <span className="text-red-500">*</span></label>
                        <input 
                          type="text" 
                          className={`w-full px-4 py-2.5 rounded-xl border bg-light-bg/40 dark:bg-dark-bg/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 ${errors.personalInfo?.fullName ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                          placeholder="Jane Doe"
                          {...register('personalInfo.fullName', { required: true })} 
                        />
                        {errors.personalInfo?.fullName && <p className="text-red-500 text-xs mt-1">Full Name is required</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Job Title <span className="text-red-500">*</span></label>
                        <input 
                          type="text" 
                          className={`w-full px-4 py-2.5 rounded-xl border bg-light-bg/40 dark:bg-dark-bg/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 ${errors.personalInfo?.title ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                          placeholder="Senior Full Stack Engineer"
                          {...register('personalInfo.title', { required: true })} 
                        />
                        {errors.personalInfo?.title && <p className="text-red-500 text-xs mt-1">Job Title is required</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Location</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50"
                        placeholder="New York, NY (or Remote)"
                        {...register('personalInfo.location')} 
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-1.5">Bio Summary</label>
                      <textarea 
                        rows={4}
                        className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50 resize-none"
                        placeholder="Explain who you are, what you specialize in, and what problems you solve..."
                        {...register('personalInfo.bio')} 
                      />
                    </div>

                    {/* Resume Upload */}
                    <div className="p-4 rounded-xl border border-dashed border-primary/40 bg-primary-glow/10">
                      <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                        <FileText size={16} className="text-primary dark:text-primary-light" />
                        Upload Resume (PDF)
                      </label>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary/40 bg-light-card dark:bg-dark-card hover:bg-primary hover:text-white hover:border-primary transition-all font-semibold text-xs cursor-pointer">
                          {uploadingResume ? <Loader size={14} className="animate-spin" /> : <Upload size={14} />}
                          {uploadingResume ? 'Uploading...' : 'Choose PDF File'}
                          <input 
                            type="file" 
                            accept="application/pdf" 
                            onChange={(e) => handleResumeUpload(e.target.files[0])} 
                            className="hidden" 
                          />
                        </label>
                        {formValues.personalInfo?.resumeUrl ? (
                          <span className="text-xs text-green-500 font-semibold flex items-center gap-1">
                            ✓ Resume Uploaded
                            <a 
                              href={`http://localhost:5000${formValues.personalInfo.resumeUrl}`} 
                              target="_blank" rel="noreferrer"
                              className="underline text-primary dark:text-primary-light ml-2"
                            >Preview</a>
                          </span>
                        ) : (
                          <span className="text-xs text-light-text/50 dark:text-dark-text/50">No resume uploaded yet. PDF only, max 10MB.</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: SKILLS */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold border-b border-light-border dark:border-dark-border pb-2">Skills Directory</h3>
                    
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddSkill(e)}
                        className="flex-grow px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light/50"
                        placeholder="Type a skill (e.g. React, Docker, Python) and press Enter"
                      />
                      <button
                        onClick={handleAddSkill}
                        className="p-3 bg-primary hover:bg-primary-light text-white rounded-xl font-semibold transition-all cursor-pointer"
                      >
                        <Plus size={18} />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4">
                      {formValues.skills && formValues.skills.length > 0 ? (
                        formValues.skills.map((skill, idx) => (
                          <div 
                            key={idx} 
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-xs font-semibold"
                          >
                            <span>{skill}</span>
                            <button 
                              type="button" 
                              onClick={() => handleRemoveSkill(skill)}
                              className="text-red-500 hover:text-red-700 font-extrabold focus:outline-none text-xs ml-1"
                            >
                              ✕
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-light-text/50 dark:text-dark-text/50 italic py-6">No skills added. Add some tags above.</div>
                      )}
                    </div>

                    {/* Tools section */}
                    <div className="space-y-4 pt-6 border-t border-light-border dark:border-dark-border mt-6">
                      <div className="flex justify-between items-center pb-2">
                        <h3 className="text-xl font-bold">Tools Directory</h3>
                        <button
                          type="button"
                          onClick={() => appendTool({ name: '', logoUrl: '' })}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-glow text-primary dark:text-primary-light border border-primary-light/20 font-semibold text-xs transition-all hover:bg-primary hover:text-white"
                        >
                          <Plus size={14} /> Add Tool
                        </button>
                      </div>
                      
                      {toolFields.length === 0 ? (
                        <div className="text-sm text-light-text/50 dark:text-dark-text/50 italic py-6 text-center">
                          No tools added. Click "Add Tool" to include Git, Github, Docker, etc.
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {toolFields.map((field, index) => (
                            <div key={field.id} className="p-4 border border-light-border dark:border-dark-border rounded-xl bg-light-bg/20 dark:bg-dark-bg/10 relative">
                              <button
                                type="button"
                                onClick={() => removeTool(index)}
                                className="absolute top-4 right-4 text-light-text/45 dark:text-dark-text/45 hover:text-red-500 transition-all"
                              >
                                <Trash2 size={16} />
                              </button>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">Tool Name <span className="text-red-500">*</span></label>
                                  <input
                                    type="text"
                                    className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.tools?.[index]?.name ? 'border-red-500' : 'border-light-border dark:border-dark-border'}`}
                                    placeholder="Git"
                                    {...register(`tools.${index}.name`, { required: true })}
                                  />
                                </div>
                                <div className="flex items-center gap-3">
                                  <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-primary hover:text-white hover:border-primary transition-all font-semibold text-xs cursor-pointer">
                                    <Upload size={12} />
                                    Upload Logo
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => handleImageUpload(e.target.files[0], 'tool', index)}
                                      className="hidden"
                                    />
                                  </label>
                                  <span className="text-[10px] text-light-text/60 dark:text-dark-text/60">
                                    {uploadingToolIdx === index ? (
                                      <span className="flex items-center gap-1"><Loader size={10} className="animate-spin" /></span>
                                    ) : (
                                      formValues.tools?.[index]?.logoUrl ? '✓ Logo Uploaded' : 'Upload logo (JPG/PNG)'
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 3: EXPERIENCE */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-2">
                      <h3 className="text-xl font-bold">Experience History</h3>
                      <button
                        type="button"
                        onClick={() => appendExp({ company: '', role: '', startDate: '', endDate: 'Present', description: '' })}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-glow text-primary dark:text-primary-light border border-primary-light/20 font-semibold text-xs transition-all hover:bg-primary hover:text-white"
                      >
                        <Plus size={14} /> Add Role
                      </button>
                    </div>

                    {expFields.length === 0 ? (
                      <div className="text-sm text-light-text/50 dark:text-dark-text/50 italic py-10 text-center">
                        No roles added. Click "Add Role" to build your timeline.
                      </div>
                    ) : (
                      <div className="space-y-6 max-h-[450px] overflow-y-auto pr-2">
                        {expFields.map((field, index) => (
                          <div key={field.id} className="p-4 border border-light-border dark:border-dark-border rounded-xl bg-light-bg/20 dark:bg-dark-bg/10 relative space-y-4">
                            <button
                              type="button"
                              onClick={() => removeExp(index)}
                              className="absolute top-4 right-4 text-light-text/45 dark:text-dark-text/45 hover:text-red-500 transition-all focus:outline-none"
                            >
                              <Trash2 size={16} />
                            </button>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Company <span className="text-red-500">*</span></label>
                                <input 
                                  type="text" 
                                  className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.experience?.[index]?.company ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                                  placeholder="Google, Freelance"
                                  {...register(`experience.${index}.company`, { required: true })} 
                                />
                                {errors.experience?.[index]?.company && <p className="text-red-500 text-[10px] mt-1 font-semibold">Company is required</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Position / Role <span className="text-red-500">*</span></label>
                                <input 
                                  type="text" 
                                  className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.experience?.[index]?.role ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                                  placeholder="Frontend Engineer"
                                  {...register(`experience.${index}.role`, { required: true })} 
                                />
                                {errors.experience?.[index]?.role && <p className="text-red-500 text-[10px] mt-1 font-semibold">Role is required</p>}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Start Date <span className="text-red-500">*</span></label>
                                <input 
                                  type="text" 
                                  className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.experience?.[index]?.startDate ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                                  placeholder="Jan 2024"
                                  {...register(`experience.${index}.startDate`, { required: true })} 
                                />
                                {errors.experience?.[index]?.startDate && <p className="text-red-500 text-[10px] mt-1 font-semibold">Start Date is required</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">End Date</label>
                                <input 
                                  type="text" 
                                  className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                  placeholder="Present, Dec 2025"
                                  {...register(`experience.${index}.endDate`)} 
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Role Description</label>
                              <textarea 
                                rows={2}
                                className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm resize-none"
                                placeholder="Details of accomplishments, systems built, technologies used..."
                                {...register(`experience.${index}.description`)} 
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 4: PROJECTS */}
                {step === 4 && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-2">
                      <h3 className="text-xl font-bold">Showcase Projects</h3>
                      <button
                        type="button"
                        onClick={() => appendProj({ title: '', description: '', imageUrl: '', demoLink: '', githubLink: '', technologies: [] })}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-glow text-primary dark:text-primary-light border border-primary-light/20 font-semibold text-xs transition-all hover:bg-primary hover:text-white"
                      >
                        <Plus size={14} /> Add Project
                      </button>
                    </div>

                    {projFields.length === 0 ? (
                      <div className="text-sm text-light-text/50 dark:text-dark-text/50 italic py-10 text-center">
                        No projects cataloged. Click "Add Project" to display your creations.
                      </div>
                    ) : (
                      <div className="space-y-6 max-h-[450px] overflow-y-auto pr-2">
                        {projFields.map((field, index) => (
                          <div key={field.id} className="p-4 border border-light-border dark:border-dark-border rounded-xl bg-light-bg/20 dark:bg-dark-bg/10 relative space-y-4">
                            <button
                              type="button"
                              onClick={() => removeProj(index)}
                              className="absolute top-4 right-4 text-light-text/45 dark:text-dark-text/45 hover:text-red-500 transition-all focus:outline-none"
                            >
                              <Trash2 size={16} />
                            </button>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Project Title <span className="text-red-500">*</span></label>
                                <input 
                                  type="text" 
                                  className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.projects?.[index]?.title ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                                  placeholder="E-Commerce API"
                                  {...register(`projects.${index}.title`, { required: true })} 
                                />
                                {errors.projects?.[index]?.title && <p className="text-red-500 text-[10px] mt-1 font-semibold">Title is required</p>}
                              </div>
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Demo / Website Link</label>
                                <input 
                                  type="text" 
                                  className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                  placeholder="https://mysite.com"
                                  {...register(`projects.${index}.demoLink`)} 
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Github Repository Link</label>
                                <input 
                                  type="text" 
                                  className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                  placeholder="https://github.com/..."
                                  {...register(`projects.${index}.githubLink`)} 
                                />
                              </div>
                              
                              {/* Project Screenshot Upload */}
                              <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Project Screenshot</label>
                                <div className="flex items-center gap-3">
                                  <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 font-semibold text-xs cursor-pointer shrink-0">
                                    <Upload size={12} />
                                    Choose File
                                    <input 
                                      type="file" 
                                      accept="image/*" 
                                      onChange={(e) => handleImageUpload(e.target.files[0], 'project', index)} 
                                      className="hidden" 
                                    />
                                  </label>
                                  <div className="text-[10px] text-light-text/60 dark:text-dark-text/60 truncate max-w-[150px]">
                                    {uploadingProjIdx === index ? (
                                      <span className="flex items-center gap-1"><Loader size={10} className="animate-spin" /> Uploading...</span>
                                    ) : (
                                      formValues.projects?.[index]?.imageUrl ? 'Screenshot Uploaded ✓' : 'No photo uploaded'
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Technologies Used (Comma Separated)</label>
                              <input 
                                type="text" 
                                className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                placeholder="React, Node.js, Express, MongoDB"
                                onChange={(e) => {
                                  const arr = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                                  setValue(`projects.${index}.technologies`, arr);
                                }}
                                defaultValue={formValues.projects?.[index]?.technologies?.join(', ') || ''}
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Project Description <span className="text-red-500">*</span></label>
                              <textarea 
                                rows={2.5}
                                className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm resize-none ${errors.projects?.[index]?.description ? 'border-red-500 ring-2 ring-red-500/20' : 'border-light-border dark:border-dark-border'}`}
                                placeholder="Describe what the application does, key challenges solved, and core features..."
                                {...register(`projects.${index}.description`, { required: true })} 
                              />
                              {errors.projects?.[index]?.description && <p className="text-red-500 text-[10px] mt-1 font-semibold">Description is required</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 5: SOCIALS & STYLE */}
                {step === 5 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold border-b border-light-border dark:border-dark-border pb-2">Social Profiles & Theme settings</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Github Profile URL</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                          placeholder="https://github.com/john"
                          {...register('socialLinks.github')} 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">LinkedIn Profile URL</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                          placeholder="https://linkedin.com/in/john"
                          {...register('socialLinks.linkedin')} 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Twitter / X URL</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                          placeholder="https://twitter.com/john"
                          {...register('socialLinks.twitter')} 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Contact Email Address</label>
                        <input 
                          type="email" 
                          className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                          placeholder="jane@workmail.com"
                          {...register('socialLinks.email')} 
                        />
                      </div>
                    </div>

                    <hr className="border-light-border dark:border-dark-border" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Brand Accent Color</label>
                        <div className="flex gap-2.5 items-center">
                          <input 
                            type="color" 
                            value={formValues.customization?.themeColor || '#6D28D9'}
                            onChange={(e) => setValue('customization.themeColor', e.target.value)}
                            className="w-10 h-10 rounded-lg cursor-pointer border border-light-border dark:border-dark-border bg-transparent outline-none shrink-0"
                          />
                          <input 
                            type="text" 
                            className="w-full px-3.5 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm font-mono"
                            placeholder="#6D28D9"
                            {...register('customization.themeColor')} 
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold mb-1.5">Template Layout</label>
                        <select
                          className="w-full px-4 py-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-sm focus:outline-none"
                          {...register('customization.templateStyle')}
                        >
                          <option value="futuristic">Futuristic Glassmorphic</option>
                          <option value="minimalist">Minimalist Developer</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 6: CERTIFICATIONS & ACHIEVEMENTS */}
                {step === 6 && (
                  <div className="space-y-8">
                    {/* Certifications */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-2">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                          <Award size={20} className="text-primary dark:text-primary-light" />
                          Certifications
                        </h3>
                        <button
                          type="button"
                          onClick={() => appendCert({ title: '', issuer: '', date: '', credentialUrl: '', imageUrl: '' })}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-glow text-primary dark:text-primary-light border border-primary-light/20 font-semibold text-xs transition-all hover:bg-primary hover:text-white"
                        >
                          <Plus size={14} /> Add Certificate
                        </button>
                      </div>

                      {certFields.length === 0 ? (
                        <div className="text-sm text-light-text/50 dark:text-dark-text/50 italic py-6 text-center">
                          No certifications added. Click "Add Certificate" to showcase your credentials.
                        </div>
                      ) : (
                        <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
                          {certFields.map((field, index) => (
                            <div key={field.id} className="p-4 border border-light-border dark:border-dark-border rounded-xl bg-light-bg/20 dark:bg-dark-bg/10 relative space-y-3">
                              <button
                                type="button"
                                onClick={() => removeCert(index)}
                                className="absolute top-4 right-4 text-light-text/45 dark:text-dark-text/45 hover:text-red-500 transition-all"
                              >
                                <Trash2 size={16} />
                              </button>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Certificate Title <span className="text-red-500">*</span></label>
                                  <input
                                    type="text"
                                    className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.certifications?.[index]?.title ? 'border-red-500' : 'border-light-border dark:border-dark-border'}`}
                                    placeholder="AWS Solutions Architect"
                                    {...register(`certifications.${index}.title`, { required: true })}
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Issuing Organization</label>
                                  <input
                                    type="text"
                                    className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                    placeholder="Amazon Web Services"
                                    {...register(`certifications.${index}.issuer`)}
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Date Earned</label>
                                  <input
                                    type="text"
                                    className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                    placeholder="Mar 2024"
                                    {...register(`certifications.${index}.date`)}
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Credential URL</label>
                                  <input
                                    type="text"
                                    className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                    placeholder="https://credly.com/..."
                                    {...register(`certifications.${index}.credentialUrl`)}
                                  />
                                </div>
                              </div>

                              {/* Certification Image Upload */}
                              <div className="flex items-center gap-3">
                                <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-primary hover:text-white hover:border-primary transition-all font-semibold text-xs cursor-pointer">
                                  <Upload size={12} />
                                  Upload Certificate Image
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e.target.files[0], 'certification', index)}
                                    className="hidden"
                                  />
                                </label>
                                <span className="text-[10px] text-light-text/60 dark:text-dark-text/60">
                                  {uploadingCertIdx === index ? (
                                    <span className="flex items-center gap-1"><Loader size={10} className="animate-spin" /> Uploading...</span>
                                  ) : (
                                    formValues.certifications?.[index]?.imageUrl ? '✓ Certificate Uploaded — click to view' : 'Upload the certificate image (JPG/PNG)'
                                  )}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Achievements */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b border-light-border dark:border-dark-border pb-2">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                          <Trophy size={20} className="text-yellow-500" />
                          Achievements
                        </h3>
                        <button
                          type="button"
                          onClick={() => appendAch({ title: '', description: '', date: '', icon: '🏆' })}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-glow text-primary dark:text-primary-light border border-primary-light/20 font-semibold text-xs transition-all hover:bg-primary hover:text-white"
                        >
                          <Plus size={14} /> Add Achievement
                        </button>
                      </div>

                      {achFields.length === 0 ? (
                        <div className="text-sm text-light-text/50 dark:text-dark-text/50 italic py-6 text-center">
                          No achievements added. Click "Add Achievement" to highlight your wins.
                        </div>
                      ) : (
                        <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
                          {achFields.map((field, index) => (
                            <div key={field.id} className="p-4 border border-light-border dark:border-dark-border rounded-xl bg-light-bg/20 dark:bg-dark-bg/10 relative space-y-3">
                              <button
                                type="button"
                                onClick={() => removeAch(index)}
                                className="absolute top-4 right-4 text-light-text/45 dark:text-dark-text/45 hover:text-red-500 transition-all"
                              >
                                <Trash2 size={16} />
                              </button>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Achievement Title <span className="text-red-500">*</span></label>
                                  <input
                                    type="text"
                                    className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.achievements?.[index]?.title ? 'border-red-500' : 'border-light-border dark:border-dark-border'}`}
                                    placeholder="Hackathon Winner – HackIndia 2024"
                                    {...register(`achievements.${index}.title`, { required: true })}
                                  />
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Icon/Emoji</label>
                                    <input
                                      type="text"
                                      className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm text-center text-lg"
                                      placeholder="🏆"
                                      {...register(`achievements.${index}.icon`)}
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Date</label>
                                    <input
                                      type="text"
                                      className="w-full px-3.5 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-bg/40 dark:bg-dark-bg/20 text-sm"
                                      placeholder="2024"
                                      {...register(`achievements.${index}.date`)}
                                    />
                                  </div>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-light-text/60 dark:text-dark-text/60 mb-1">Description</label>
                                  <textarea
                                    rows={2}
                                    className={`w-full px-3.5 py-2 rounded-lg border bg-light-bg/40 dark:bg-dark-bg/20 text-sm ${errors.achievements?.[index]?.description ? 'border-red-500' : 'border-light-border dark:border-dark-border'}`}
                                    placeholder="Brief description of the achievement..."
                                    {...register(`achievements.${index}.description`)}
                                  />
                                </div>
                                <div className="flex items-center gap-3">
                                  <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-primary hover:text-white hover:border-primary transition-all font-semibold text-xs cursor-pointer">
                                    <Upload size={12} />
                                    Upload Achievement Proof Image
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => handleImageUpload(e.target.files[0], 'achievement', index)}
                                      className="hidden"
                                    />
                                  </label>
                                  <span className="text-[10px] text-light-text/60 dark:text-dark-text/60">
                                    {uploadingAchIdx === index ? (
                                      <span className="flex items-center gap-1"><Loader size={10} className="animate-spin" /> Uploading...</span>
                                    ) : (
                                      formValues.achievements?.[index]?.proofImageUrl ? '✓ Proof Uploaded' : 'Upload proof image (JPG/PNG)'
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </form>
            </GlassCard>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={() => setStep(prev => Math.max(prev - 1, 1))}
              disabled={step === 1}
              className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:bg-light-bg/40 dark:hover:bg-dark-bg/40 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-sm"
            >
              <ChevronLeft size={16} />
              <span>Back</span>
            </button>

            {step < 6 ? (
              <button
                onClick={handleNextStep}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20 cursor-pointer text-sm"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit(onSubmit, (err) => console.log('Validation Errors:', err))}
                disabled={isSaving}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-white bg-primary hover:bg-primary-light transition-all shadow-md dark:shadow-purple-glow/20 disabled:opacity-50 cursor-pointer text-sm"
              >
                {isSaving ? <Loader size={16} className="animate-spin" /> : <Save size={16} />}
                <span>{isSaving ? 'Saving...' : 'Publish'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Preview frame */}
        <div className={`lg:col-span-5 h-[70vh] lg:h-[80vh] flex flex-col ${activeTab === 'preview' ? 'block' : 'hidden lg:flex'}`}>
          <div className="flex items-center gap-2 mb-3.5 pl-1 text-light-text/60 dark:text-dark-text/60 text-xs font-bold tracking-wider uppercase">
            <MonitorPlay size={14} className="text-primary dark:text-primary-light" />
            <span>Interactive Live Sandbox</span>
          </div>
          <div className="flex-grow shadow-2xl relative">
            <LivePreview 
              data={formValues} 
              themeColor={formValues.customization.themeColor} 
              templateStyle={formValues.customization.templateStyle}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
