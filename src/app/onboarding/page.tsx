"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const LANGUAGES = [
  { code: "en", label: "English", script: "English", flag: "🇬🇧" },
  { code: "hi", label: "हिन्दी", script: "Hindi", flag: "🇮🇳" },
  { code: "mr", label: "मराठी", script: "Marathi", flag: "🇮🇳" },
  { code: "kn", label: "ಕನ್ನಡ", script: "Kannada", flag: "🇮🇳" },
];

const EDUCATION_LEVELS = [
  "Below 10th", "10th Pass", "12th Pass", "ITI / Diploma",
  "Graduate", "Post Graduate", "Professional Degree", "PhD",
];

const JOB_STATUSES = [
  { value: "student", label: "Student" },
  { value: "employed", label: "Employed" },
  { value: "unemployed", label: "Unemployed / Seeking work" },
  { value: "freelancer", label: "Freelancer / Consultant" },
  { value: "business-owner", label: "Business Owner" },
];

const DOMAINS = [
  "Technology", "Healthcare", "Education", "Finance", "Agriculture",
  "Manufacturing", "Retail", "Government", "NGO / Social Work", "Other",
];

const INTEREST_CHIPS = [
  "Technology", "Business", "Education", "Healthcare", "Finance",
  "Creative", "Agriculture", "Manufacturing", "Services", "Other",
];

const GOAL_PATHS = [
  {
    id: "employment",
    title: "Employment",
    icon: "💼",
    desc: "Find a job, grow in a career, switch sectors or get promoted.",
    color: "#0B2E4F",
  },
  {
    id: "self-employment",
    title: "Self-Employment",
    icon: "🛠️",
    desc: "Work independently — freelancing, consulting, gig work, trades.",
    color: "#157A8C",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    icon: "🚀",
    desc: "Start or scale a business, build a team, create value at scale.",
    color: "#2EC4B6",
  },
];

const TOTAL_STEPS = 7;

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between text-xs mb-2" style={{ color: "#5B6B73" }}>
        <span>Step {step} of {TOTAL_STEPS}</span>
        <span>{Math.round((step / TOTAL_STEPS) * 100)}% complete</span>
      </div>
      <div className="w-full rounded-full h-2" style={{ background: "#DDE7EB" }}>
        <div
          className="h-2 rounded-full transition-all duration-500"
          style={{
            width: `${(step / TOTAL_STEPS) * 100}%`,
            background: "linear-gradient(90deg, #157A8C, #2EC4B6)",
          }}
        />
      </div>
      <div className="flex justify-between mt-2">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
            style={{
              background: i + 1 <= step ? "#2EC4B6" : "#DDE7EB",
              color: i + 1 <= step ? "white" : "#5B6B73",
              transform: i + 1 === step ? "scale(1.25)" : "scale(1)",
            }}
          >
            {i + 1 < step ? "✓" : i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [animating, setAnimating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    language: "",
    name: "", email: "", password: "", age: "", city: "",
    education: "", jobStatus: "", domain: "",
    interests: [] as string[],
    techComfort: 3, confidence: 3, willingnessToLearn: 3,
    goalPath: "",
  });

  function goNext() {
    setAnimating(true);
    setTimeout(() => { setStep((s) => s + 1); setAnimating(false); }, 250);
  }
  function goBack() {
    setAnimating(true);
    setTimeout(() => { setStep((s) => s - 1); setAnimating(false); }, 250);
  }

  function toggleInterest(chip: string) {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(chip)
        ? f.interests.filter((i) => i !== chip)
        : [...f.interests, chip],
    }));
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "register", ...form }),
      });
      if (res.ok) {
        router.push("/dashboard");
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || "Something went wrong. Please try again.");
      }
    } catch {
      // API not ready — navigate to dashboard as demo
      router.push("/dashboard");
    } finally {
      setSubmitting(false);
    }
  }

  const cardStyle: React.CSSProperties = {
    background: "white",
    borderRadius: "1.25rem",
    boxShadow: "0 4px 32px rgba(11,46,79,0.10)",
    padding: "2.5rem",
    maxWidth: 600,
    width: "100%",
    opacity: animating ? 0 : 1,
    transform: animating ? "translateY(16px)" : "translateY(0)",
    transition: "opacity 0.25s, transform 0.25s",
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center py-12 px-4"
      style={{ background: "linear-gradient(135deg, #0B2E4F 0%, #157A8C 60%, #2EC4B6 100%)" }}
    >
      {/* Logo */}
      <div className="mb-8 text-center">
        <span className="text-white text-3xl font-bold tracking-tight">TrustedNextStep</span>
        <p className="text-teal-200 text-sm mt-1" style={{ color: "#a7e8e4" }}>
          Your personalised growth journey begins here
        </p>
      </div>

      <div style={cardStyle}>
        <ProgressBar step={step} />

        {/* Step 1: Language */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>
              Choose Your Language
            </h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>
              Select the language you&apos;re most comfortable with.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setForm((f) => ({ ...f, language: lang.code }))}
                  className="rounded-xl p-5 text-left transition-all duration-200 border-2"
                  style={{
                    border: form.language === lang.code
                      ? "2px solid #2EC4B6"
                      : "2px solid #DDE7EB",
                    background: form.language === lang.code ? "#EEF4F6" : "white",
                    boxShadow: form.language === lang.code
                      ? "0 0 0 4px rgba(46,196,182,0.15)"
                      : "none",
                  }}
                >
                  <div className="text-3xl mb-2">{lang.flag}</div>
                  <div className="text-lg font-bold" style={{ color: "#0B2E4F" }}>{lang.label}</div>
                  <div className="text-xs" style={{ color: "#5B6B73" }}>{lang.script}</div>
                </button>
              ))}
            </div>
            <button
              onClick={goNext}
              disabled={!form.language}
              className="mt-8 w-full py-3 rounded-xl font-semibold text-white transition-all duration-200"
              style={{
                background: form.language
                  ? "linear-gradient(90deg, #157A8C, #2EC4B6)"
                  : "#DDE7EB",
                cursor: form.language ? "pointer" : "not-allowed",
              }}
            >
              Continue →
            </button>
          </div>
        )}

        {/* Step 2: Basic Info */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>Basic Information</h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>Tell us a little about yourself.</p>
            <div className="flex flex-col gap-4">
              {[
                { key: "name", label: "Full Name", type: "text", placeholder: "Ravi Kumar" },
                { key: "email", label: "Email Address", type: "email", placeholder: "ravi@example.com" },
                { key: "password", label: "Create Password", type: "password", placeholder: "••••••••" },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-semibold mb-1" style={{ color: "#0B2E4F" }}>{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key as keyof typeof form] as string}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border outline-none transition-all"
                    style={{
                      border: "1.5px solid #DDE7EB",
                      background: "#F2F7F9",
                      color: "#1B2A33",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#2EC4B6")}
                    onBlur={(e) => (e.target.style.borderColor = "#DDE7EB")}
                  />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1" style={{ color: "#0B2E4F" }}>Age</label>
                  <input
                    type="number" min={14} max={70}
                    placeholder="25"
                    value={form.age}
                    onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border outline-none"
                    style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9", color: "#1B2A33" }}
                    onFocus={(e) => (e.target.style.borderColor = "#2EC4B6")}
                    onBlur={(e) => (e.target.style.borderColor = "#DDE7EB")}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1" style={{ color: "#0B2E4F" }}>City</label>
                  <input
                    type="text"
                    placeholder="Bengaluru"
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border outline-none"
                    style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9", color: "#1B2A33" }}
                    onFocus={(e) => (e.target.style.borderColor = "#2EC4B6")}
                    onBlur={(e) => (e.target.style.borderColor = "#DDE7EB")}
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={goBack} className="px-6 py-3 rounded-xl font-semibold border" style={{ border: "1.5px solid #DDE7EB", color: "#5B6B73" }}>← Back</button>
              <button
                onClick={goNext}
                disabled={!form.name || !form.email || !form.password}
                className="flex-1 py-3 rounded-xl font-semibold text-white"
                style={{ background: (form.name && form.email && form.password) ? "linear-gradient(90deg,#157A8C,#2EC4B6)" : "#DDE7EB" }}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Current Situation */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>Your Current Situation</h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>Help us understand where you are right now.</p>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1" style={{ color: "#0B2E4F" }}>Education Level</label>
                <select
                  value={form.education}
                  onChange={(e) => setForm((f) => ({ ...f, education: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border outline-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9", color: "#1B2A33" }}
                >
                  <option value="">Select your education level</option>
                  {EDUCATION_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1" style={{ color: "#0B2E4F" }}>Current Status</label>
                <select
                  value={form.jobStatus}
                  onChange={(e) => setForm((f) => ({ ...f, jobStatus: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border outline-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9", color: "#1B2A33" }}
                >
                  <option value="">Select your current status</option>
                  {JOB_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1" style={{ color: "#0B2E4F" }}>Domain / Sector</label>
                <select
                  value={form.domain}
                  onChange={(e) => setForm((f) => ({ ...f, domain: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border outline-none"
                  style={{ border: "1.5px solid #DDE7EB", background: "#F2F7F9", color: "#1B2A33" }}
                >
                  <option value="">Select your domain</option>
                  {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={goBack} className="px-6 py-3 rounded-xl font-semibold border" style={{ border: "1.5px solid #DDE7EB", color: "#5B6B73" }}>← Back</button>
              <button
                onClick={goNext}
                disabled={!form.education || !form.jobStatus}
                className="flex-1 py-3 rounded-xl font-semibold text-white"
                style={{ background: (form.education && form.jobStatus) ? "linear-gradient(90deg,#157A8C,#2EC4B6)" : "#DDE7EB" }}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Interests & Skills */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>Interests & Skills</h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>Select all areas that interest you (pick as many as you like).</p>
            <div className="flex flex-wrap gap-3">
              {INTEREST_CHIPS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => toggleInterest(chip)}
                  className="px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200"
                  style={{
                    border: form.interests.includes(chip) ? "2px solid #2EC4B6" : "2px solid #DDE7EB",
                    background: form.interests.includes(chip) ? "#2EC4B6" : "white",
                    color: form.interests.includes(chip) ? "white" : "#5B6B73",
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs" style={{ color: "#5B6B73" }}>
              {form.interests.length} selected
            </p>
            <div className="flex gap-3 mt-8">
              <button onClick={goBack} className="px-6 py-3 rounded-xl font-semibold border" style={{ border: "1.5px solid #DDE7EB", color: "#5B6B73" }}>← Back</button>
              <button
                onClick={goNext}
                disabled={form.interests.length === 0}
                className="flex-1 py-3 rounded-xl font-semibold text-white"
                style={{ background: form.interests.length > 0 ? "linear-gradient(90deg,#157A8C,#2EC4B6)" : "#DDE7EB" }}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Self-Assessment */}
        {step === 5 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>Self-Assessment</h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>Rate yourself honestly — this helps us personalise your path.</p>
            {[
              { key: "techComfort", label: "Tech Comfort", low: "Not comfortable", high: "Very comfortable" },
              { key: "confidence", label: "Confidence", low: "Low confidence", high: "Very confident" },
              { key: "willingnessToLearn", label: "Willingness to Learn", low: "Reluctant", high: "Eager to learn" },
            ].map(({ key, label, low, high }) => (
              <div key={key} className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold" style={{ color: "#0B2E4F" }}>{label}</label>
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: "linear-gradient(135deg,#157A8C,#2EC4B6)" }}
                  >
                    {form[key as keyof typeof form]}
                  </span>
                </div>
                <input
                  type="range" min={1} max={5} step={1}
                  value={form[key as keyof typeof form] as number}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: Number(e.target.value) }))}
                  className="w-full accent-teal-500"
                  style={{ accentColor: "#2EC4B6" }}
                />
                <div className="flex justify-between text-xs mt-1" style={{ color: "#5B6B73" }}>
                  <span>{low}</span>
                  <span>{high}</span>
                </div>
              </div>
            ))}
            <div className="flex gap-3 mt-4">
              <button onClick={goBack} className="px-6 py-3 rounded-xl font-semibold border" style={{ border: "1.5px solid #DDE7EB", color: "#5B6B73" }}>← Back</button>
              <button onClick={goNext} className="flex-1 py-3 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(90deg,#157A8C,#2EC4B6)" }}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 6: Goal Path */}
        {step === 6 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>Your Goal Path</h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>What&apos;s your primary aspiration right now? You can change this later.</p>
            <div className="flex flex-col gap-4">
              {GOAL_PATHS.map((path) => (
                <button
                  key={path.id}
                  onClick={() => setForm((f) => ({ ...f, goalPath: path.id }))}
                  className="rounded-xl p-5 text-left transition-all duration-200 border-2"
                  style={{
                    border: form.goalPath === path.id ? "2px solid #2EC4B6" : "2px solid #DDE7EB",
                    background: form.goalPath === path.id
                      ? `linear-gradient(135deg, ${path.color}15, #2EC4B615)`
                      : "white",
                    boxShadow: form.goalPath === path.id ? "0 0 0 4px rgba(46,196,182,0.12)" : "none",
                  }}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-4xl">{path.icon}</span>
                    <div>
                      <div className="font-bold text-lg mb-1" style={{ color: path.color }}>{path.title}</div>
                      <div className="text-sm" style={{ color: "#5B6B73" }}>{path.desc}</div>
                    </div>
                    {form.goalPath === path.id && (
                      <span className="ml-auto text-2xl" style={{ color: "#2EC4B6" }}>✓</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-8">
              <button onClick={goBack} className="px-6 py-3 rounded-xl font-semibold border" style={{ border: "1.5px solid #DDE7EB", color: "#5B6B73" }}>← Back</button>
              <button
                onClick={goNext}
                disabled={!form.goalPath}
                className="flex-1 py-3 rounded-xl font-semibold text-white"
                style={{ background: form.goalPath ? "linear-gradient(90deg,#157A8C,#2EC4B6)" : "#DDE7EB" }}
              >
                Review & Submit →
              </button>
            </div>
          </div>
        )}

        {/* Step 7: Summary */}
        {step === 7 && (
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "#0B2E4F" }}>Review Your Profile</h2>
            <p className="mb-6 text-sm" style={{ color: "#5B6B73" }}>Everything looks good? Let&apos;s get started.</p>
            <div className="rounded-xl p-5 mb-6" style={{ background: "#EEF4F6" }}>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {[
                  { label: "Name", value: form.name },
                  { label: "Email", value: form.email },
                  { label: "Age", value: form.age },
                  { label: "City", value: form.city },
                  { label: "Education", value: form.education },
                  { label: "Status", value: JOB_STATUSES.find(s => s.value === form.jobStatus)?.label || form.jobStatus },
                  { label: "Domain", value: form.domain },
                  { label: "Goal Path", value: GOAL_PATHS.find(p => p.id === form.goalPath)?.title || form.goalPath },
                  { label: "Language", value: LANGUAGES.find(l => l.code === form.language)?.script || form.language },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <span className="font-semibold" style={{ color: "#157A8C" }}>{label}: </span>
                    <span style={{ color: "#1B2A33" }}>{value || "—"}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <span className="font-semibold text-sm" style={{ color: "#157A8C" }}>Interests: </span>
                <span className="text-sm" style={{ color: "#1B2A33" }}>{form.interests.join(", ") || "—"}</span>
              </div>
            </div>
            {error && (
              <div className="mb-4 p-3 rounded-lg text-sm" style={{ background: "#FEE2E2", color: "#B91C1C" }}>
                {error}
              </div>
            )}
            <div className="flex gap-3">
              <button onClick={goBack} className="px-6 py-3 rounded-xl font-semibold border" style={{ border: "1.5px solid #DDE7EB", color: "#5B6B73" }}>← Back</button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex-1 py-3 rounded-xl font-semibold text-white transition-all"
                style={{
                  background: submitting ? "#DDE7EB" : "linear-gradient(90deg,#0B2E4F,#157A8C,#2EC4B6)",
                  backgroundSize: "200% auto",
                }}
              >
                {submitting ? "Creating your journey…" : "🚀 Start My Journey"}
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="mt-8 text-xs text-center" style={{ color: "rgba(255,255,255,0.6)" }}>
        By continuing you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}
