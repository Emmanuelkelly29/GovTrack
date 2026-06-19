"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User, Mail, Phone, Lock, Building2, MapPin, FileText,
  ArrowRight, ArrowLeft, CheckCircle2, Upload, Loader2, ShieldCheck,
} from "lucide-react";
import { OGUN_LGAS, MINISTRIES } from "@/lib/mockData";

const ROLES = [
  {
    id: "GOVERNMENT_OFFICIAL",
    label: "Government Official",
    desc: "Governor's PA, Commissioner, Commissioner's PA",
    icon: "🏛️",
    color: "border-green-500/40 bg-green-500/8",
    reqs: ["NIN", "Government ID", "Phone", "Email"],
  },
  {
    id: "CONTRACTOR",
    label: "Contractor / Company",
    desc: "Construction firms, infrastructure contractors",
    icon: "🔨",
    color: "border-amber-500/40 bg-amber-500/8",
    reqs: ["NIN", "BVN", "CAC Certificate", "Tax Clearance", "Company Profile"],
  },
  {
    id: "AUDITOR",
    label: "Auditor",
    desc: "Independent inspectors and quality verifiers",
    icon: "🔍",
    color: "border-cyan-500/40 bg-cyan-500/8",
    reqs: ["NIN", "Government ID", "Certification", "Email"],
  },
  {
    id: "LGA_OFFICER",
    label: "LGA Officer",
    desc: "Local government officers monitoring local projects",
    icon: "📍",
    color: "border-purple-500/40 bg-purple-500/8",
    reqs: ["NIN", "Government ID", "LGA Assignment"],
  },
];

const STEPS = ["Select Role", "Personal Info", "Verification Documents", "Review & Submit"];

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    nin: "",
    password: "",
    confirmPassword: "",
    ministry: "",
    lga: "",
    officialRole: "",
    companyName: "",
    cacNumber: "",
    bvn: "",
    taxClearance: "",
    directorName: "",
    companyAddress: "",
  });

  const updateForm = (key: string, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async () => {
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          selectedRole,
          ...form,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitError(result.error || "Registration failed");
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Unable to submit your application right now.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="w-full max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-3xl font-black text-white mb-3">Application Submitted!</h2>
        <p className="text-[#8BA3BE] mb-2">
          Your account request has been received and is now pending verification.
        </p>
        <p className="text-[#8BA3BE] text-sm mb-8">
          You will receive an email notification within{" "}
          <strong className="text-white">2–5 working days</strong> once your account is approved by the system administrator.
        </p>
        <div className="p-4 bg-green-500/8 border border-green-500/20 rounded-xl text-left mb-6">
          <p className="text-xs text-[#8BA3BE] font-medium mb-2 uppercase tracking-wider">What happens next</p>
          <ul className="space-y-2">
            {[
              "Admin reviews your submitted documents",
              "NIN and identity verification completed",
              "Account approved and activated",
              "Login credentials sent to your email",
            ].map((step, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-[#8BA3BE]">
                <span className="text-green-400 font-bold">{i + 1}.</span> {step}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/login" className="btn-primary w-full justify-center py-3.5">
          Return to Login
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-6 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white">GovTrack Nigeria</span>
        </div>
        <h1 className="text-3xl font-black text-white mb-2">Request Access</h1>
        <p className="text-[#8BA3BE] text-sm">
          All accounts require verification. Approval takes 2–5 working days.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center mb-8">
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border transition-all ${
                i < currentStep
                  ? "bg-green-500 border-green-500 text-white"
                  : i === currentStep
                  ? "bg-green-500/15 border-green-500 text-green-400"
                  : "bg-white/5 border-white/10 text-[#4A6580]"
              }`}
            >
              {i < currentStep ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                i + 1
              )}
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-px mx-2 transition-all ${
                  i < currentStep ? "bg-green-500" : "bg-white/10"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <p className="text-xs text-[#8BA3BE] mb-6 font-medium">{STEPS[currentStep]}</p>

      {/* Step 0: Role Selection */}
      {currentStep === 0 && (
        <div className="space-y-4">
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRole(role.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedRole === role.id
                  ? role.color + " shadow-[0_0_15px_rgba(0,200,100,0.1)]"
                  : "border-white/8 bg-white/3 hover:bg-white/5 hover:border-white/15"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{role.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-semibold">{role.label}</h3>
                    {selectedRole === role.id && (
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                    )}
                  </div>
                  <p className="text-sm text-[#8BA3BE] mt-0.5">{role.desc}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {role.reqs.map((req) => (
                      <span key={req} className="text-xs bg-white/8 text-[#8BA3BE] px-2 py-0.5 rounded-md">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Step 1: Personal Info */}
      {currentStep === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Full Legal Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
              <input className="input-field pl-10" placeholder="As on your ID" value={form.fullName} onChange={(e) => updateForm("fullName", e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
              <input className="input-field pl-10" placeholder="Choose a username" value={form.username} onChange={(e) => updateForm("username", e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Official Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
              <input type="email" className="input-field pl-10" placeholder="you@ogunstate.gov.ng" value={form.email} onChange={(e) => updateForm("email", e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
              <input className="input-field pl-10" placeholder="+234 801 234 5678" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8BA3BE] mb-2">NIN (National Identity Number)</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
              <input className="input-field pl-10" placeholder="11-digit NIN" maxLength={11} value={form.nin} onChange={(e) => updateForm("nin", e.target.value)} />
            </div>
          </div>
          {selectedRole === "GOVERNMENT_OFFICIAL" || selectedRole === "AUDITOR" ? (
            <>
              {selectedRole === "GOVERNMENT_OFFICIAL" ? (
                <div>
                  <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Official Role</label>
                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
                    <select className="input-field pl-10" value={form.officialRole} onChange={(e) => updateForm("officialRole", e.target.value)}>
                      <option value="">Select official role</option>
                      <option value="COMMISSIONER">Commissioner</option>
                      <option value="COMMISSIONER_PA">Commissioner's PA</option>
                      <option value="GOVERNOR_PA">Governor's PA</option>
                    </select>
                  </div>
                </div>
              ) : null}
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Ministry / Department</label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
                  <select className="input-field pl-10" value={form.ministry} onChange={(e) => updateForm("ministry", e.target.value)}>
                    <option value="">Select ministry</option>
                    {MINISTRIES.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>
            </>
          ) : null}
          {selectedRole === "LGA_OFFICER" ? (
            <div>
              <label className="block text-sm font-medium text-[#8BA3BE] mb-2">LGA Assignment</label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
                <select className="input-field pl-10" value={form.lga} onChange={(e) => updateForm("lga", e.target.value)}>
                  <option value="">Select LGA</option>
                  {OGUN_LGAS.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>
          ) : null}
          {selectedRole === "CONTRACTOR" ? (
            <>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Company Name</label>
                <input className="input-field" placeholder="Registered company name" value={form.companyName} onChange={(e) => updateForm("companyName", e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">CAC Registration Number</label>
                <input className="input-field" placeholder="RC-XXXX-XXXXXX" value={form.cacNumber} onChange={(e) => updateForm("cacNumber", e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#8BA3BE] mb-2">BVN</label>
                <input className="input-field" placeholder="11-digit BVN" maxLength={11} value={form.bvn} onChange={(e) => updateForm("bvn", e.target.value)} />
              </div>
            </>
          ) : null}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
                <input type="password" className="input-field pl-10" placeholder="Min 8 chars" value={form.password} onChange={(e) => updateForm("password", e.target.value)} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8BA3BE] mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4A6580]" size={17} />
                <input type="password" className="input-field pl-10" placeholder="Repeat password" value={form.confirmPassword} onChange={(e) => updateForm("confirmPassword", e.target.value)} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Document Upload */}
      {currentStep === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-[#8BA3BE]">
            Upload required verification documents. All files must be clear, legible, and valid.
          </p>
          {[
            { label: "Government-Issued ID", desc: "NIN slip, Driver's License, or International Passport", accept: ".jpg,.png,.pdf" },
            { label: "Tax Clearance Certificate", desc: "Valid for current or previous year", accept: ".pdf,.jpg,.png" },
            selectedRole === "CONTRACTOR" ? { label: "CAC Certificate", desc: "Certificate of Incorporation from CAC", accept: ".pdf" } : null,
            selectedRole === "CONTRACTOR" ? { label: "Company Profile / Credentials", desc: "Projects portfolio and credentials", accept: ".pdf" } : null,
          ]
            .filter(Boolean)
            .map((doc) => (
              <div key={doc!.label} className="p-4 border border-dashed border-white/15 rounded-xl hover:border-green-500/30 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Upload className="w-5 h-5 text-[#8BA3BE]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{doc!.label}</p>
                    <p className="text-[#4A6580] text-xs">{doc!.desc}</p>
                  </div>
                  <span className="text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                    Upload
                  </span>
                </div>
              </div>
            ))}
          <div className="p-3 bg-amber-500/8 border border-amber-500/20 rounded-xl">
            <p className="text-xs text-amber-400">
              ⚠️ All submitted documents will be verified by the system administrator. False information is a criminal offense under Nigerian law.
            </p>
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {currentStep === 3 && (
        <div className="space-y-4">
          <div className="p-5 card space-y-3">
            <h3 className="font-bold text-white text-sm">Application Summary</h3>
            {[
              { label: "Role", value: ROLES.find((r) => r.id === selectedRole)?.label || "-" },
              { label: "Name", value: form.fullName || "Not provided" },
              { label: "Username", value: form.username || "Not provided" },
              { label: "Email", value: form.email || "Not provided" },
              { label: "Phone", value: form.phone || "Not provided" },
              { label: "NIN", value: form.nin ? `****${form.nin.slice(-4)}` : "Not provided" },
              ...(form.officialRole ? [{ label: "Official Role", value: form.officialRole }] : []),
              ...(form.ministry ? [{ label: "Ministry", value: form.ministry }] : []),
              ...(form.lga ? [{ label: "LGA", value: form.lga }] : []),
              ...(form.companyName ? [{ label: "Company", value: form.companyName }] : []),
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between text-sm">
                <span className="text-[#8BA3BE]">{label}</span>
                <span className="text-white font-medium">{value}</span>
              </div>
            ))}
          </div>
          <div className="flex items-start gap-3 p-4 bg-white/3 border border-white/8 rounded-xl">
            <input type="checkbox" id="agree" className="mt-1 accent-green-500 w-4 h-4 flex-shrink-0" />
            <label htmlFor="agree" className="text-sm text-[#8BA3BE] cursor-pointer">
              I declare that all information provided is accurate and complete. I understand that false information may result in rejection and legal action.
            </label>
          </div>
          {submitError ? (
            <div className="rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-sm text-red-300">
              {submitError}
            </div>
          ) : null}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3 mt-8">
        {currentStep > 0 && (
          <button
            type="button"
            onClick={() => setCurrentStep((s) => s - 1)}
            className="btn-ghost flex-1 justify-center py-3.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}
        {currentStep < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((s) => s + 1)}
            disabled={currentStep === 0 && !selectedRole}
            className="btn-primary flex-1 justify-center py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="btn-primary flex-1 justify-center py-3.5"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit Application
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        )}
      </div>

      <p className="text-center text-sm text-[#8BA3BE] mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-green-400 hover:text-green-300 transition-colors font-medium">
          Sign in →
        </Link>
      </p>
    </div>
  );
}
