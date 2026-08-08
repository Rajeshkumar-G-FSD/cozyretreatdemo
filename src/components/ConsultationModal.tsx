import React, { useState } from 'react';
import { ConsultationFormData } from '../types';
import { SERVICES } from '../data/mockData';
import { X, Calendar, Clock, CheckCircle2, Building, DollarSign, User, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

interface ConsultationModalProps {
  initialServiceId?: string;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  initialServiceId,
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    serviceId: initialServiceId || SERVICES[0].id,
    spaceType: 'Full Home Residence',
    squareFootage: '1,500 - 3,000 sq ft',
    budgetRange: '$15,000 – $35,000',
    timeline: 'Within 1-3 Months',
    preferredDate: '',
    preferredTime: 'Morning (9 AM - 12 PM)',
    projectNotes: '',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    } else {
      // Complete submission
      const code = 'TERRA-' + Math.floor(100000 + Math.random() * 900000);
      setConfirmationCode(code);
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#F8F3EA] max-w-2xl w-full rounded-3xl p-8 sm:p-10 border border-[#dfd9d1] relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
        >
          <X className="w-6 h-6 text-[#201b16]" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5e6540] mb-2">
              <Calendar className="w-4 h-4 text-[#c4774f]" />
              <span>Design Consultation Portal</span>
            </div>

            <h3 className="font-serif text-3xl font-bold text-[#201b16] mb-2">
              {step === 1 ? 'Tell Us About Yourself' : 'Project Vision & Timeline'}
            </h3>
            <p className="text-xs text-[#504539] mb-6">
              Step 0{step} of 02 — Schedule a 30-minute private consultation with Principal Designer Marisa.
            </p>

            <div className="w-full bg-[#e3dcd4] h-1.5 rounded-full mb-8 overflow-hidden">
              <div
                className="bg-[#5e6540] h-full transition-all duration-300"
                style={{ width: `${(step / 2) * 100}%` }}
              ></div>
            </div>

            <form onSubmit={handleNext} className="space-y-4">
              {step === 1 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#5e6540] absolute left-3.5 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Eleanor Vance"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#5e6540] absolute left-3.5 top-3" />
                        <input
                          type="email"
                          required
                          placeholder="eleanor@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#5e6540] absolute left-3.5 top-3" />
                        <input
                          type="tel"
                          required
                          placeholder="(512) 555-0192"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Project Location / City *
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#5e6540] absolute left-3.5 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Austin, TX"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                      Service Interest *
                    </label>
                    <select
                      value={formData.serviceId}
                      onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                      className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title} ({s.investmentRange})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#5e6540] text-[#F8F3EA] py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors mt-4"
                  >
                    Continue to Scope & Schedule →
                  </button>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Estimated Space Type
                      </label>
                      <select
                        value={formData.spaceType}
                        onChange={(e) => setFormData({ ...formData, spaceType: e.target.value })}
                        className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                      >
                        <option value="Full Home Residence">Full Home Residence</option>
                        <option value="Living & Dining Area">Living & Dining Area</option>
                        <option value="Kitchen & Bath">Kitchen & Bath</option>
                        <option value="Primary Bedroom Suite">Primary Bedroom Suite</option>
                        <option value="Retreat / Vacation Home">Retreat / Vacation Home</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Investment Framework
                      </label>
                      <select
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                        className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                      >
                        <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                        <option value="$15,000 – $35,000">$15,000 – $35,000</option>
                        <option value="$35,000 – $75,000">$35,000 – $75,000</option>
                        <option value="$75,000+">$75,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                      >
                        <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                        <option value="Afternoon (12 PM - 3 PM)">Afternoon (12 PM - 3 PM)</option>
                        <option value="Late Afternoon (3 PM - 6 PM)">Late Afternoon (3 PM - 6 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                      Project Notes & Aesthetic Goals
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share any details about your lifestyle, natural light preferences, or current floorplan..."
                      value={formData.projectNotes}
                      onChange={(e) => setFormData({ ...formData, projectNotes: e.target.value })}
                      className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-3.5 border border-[#5e6540]/30 rounded-full text-xs font-semibold uppercase text-[#504539] hover:bg-[#e3dcd4]"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#5e6540] text-[#F8F3EA] py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors shadow-md"
                    >
                      Confirm & Book Consultation
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-6 space-y-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-[#5e6540] text-[#F8F3EA] rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-3xl font-bold text-[#201b16]">
              Consultation Requested!
            </h3>

            <p className="text-sm text-[#504539] max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#201b16]">{formData.fullName}</strong>. Principal Designer Marisa has received your request and will review your project vision.
            </p>

            <div className="bg-[#f0e9df] p-6 rounded-2xl max-w-md mx-auto text-left border border-[#dfd9d1] space-y-2 text-xs text-[#201b16]">
              <div className="flex justify-between border-b border-[#dfd9d1] pb-2">
                <span className="text-[#504539]">Confirmation Code:</span>
                <span className="font-mono font-bold text-[#5e6540]">{confirmationCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#504539]">Requested Date:</span>
                <span className="font-semibold">{formData.preferredDate || 'To be confirmed'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#504539]">Time Window:</span>
                <span className="font-semibold">{formData.preferredTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#504539]">Location:</span>
                <span className="font-semibold">{formData.location}</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="bg-[#5e6540] text-[#F8F3EA] px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors"
              >
                Return to Studio Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
