"use client";
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import SplitTextReveal from "../SplitTextReveal";
import { useTransitionContext } from "../TransitionProvider";
import {
  validateName,
  validateEmail,
  validatePhone,
  validateCity,
  validateProjectDescription,
  validateInterestedIn,
} from "../../lib/validation";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  interestedIn: string;
  description: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  city: "",
  interestedIn: "",
  description: "",
};

const interestedOptions = [
  "Vending Machine Installation",
  "Smart Micro-Market Setup",
  "Snack & Beverage Vending",
  "Machine Relocation & Maintenance",
  "Other / Consultation",
];

const stripTags = (v: string) => v.replace(/<[^>]*>/g, "");

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { isTransitionComplete } = useTransitionContext();
  const formRef = useRef<HTMLFormElement>(null);

  // Entrance animation: fade the form fields in once, after the page transition
  useEffect(() => {
    if (!isTransitionComplete || !formRef.current) return;
    const tween = gsap.fromTo(
      formRef.current.children,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.08, delay: 1.2 },
    );
    return () => {
      tween.kill();
    };
  }, [isTransitionComplete]);

  const validateAll = (): boolean => {
    const next: FormErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      phone: validatePhone(formData.phone),
      city: validateCity(formData.city),
      interestedIn: validateInterestedIn(formData.interestedIn),
      description: validateProjectDescription(formData.description),
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: stripTags(value) }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      // TODO: replace with real endpoint (static export has no server routes)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Mock form submission:", formData);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError("An error occurred while submitting the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: keyof ContactFormData) =>
    `w-full px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 text-base xl:text-lg 2xl:text-xl border focus:outline-none bg-surface placeholder-gray-400 text-text transition-colors duration-200 ${
      errors[field]
        ? "border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-400"
        : "border-border focus:border-primary focus:ring-1 focus:ring-primary-muted"
    }`;

  const fieldError = (field: keyof ContactFormData) =>
    errors[field] && (
      <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">{errors[field]}</p>
    );

  return (
    <div className="bg-surface">
      <div className="px-4 sm:px-8 xl:px-10 2xl:px-12 py-8 xl:py-10 2xl:py-12 max-w-5xl 2xl:max-w-6xl mx-auto">
        {isSubmitted ? (
          <div className="text-center py-16">
            <div className="w-14 h-14 xl:w-16 xl:h-16 2xl:w-20 2xl:h-20 mx-auto mb-4 xl:mb-5 2xl:mb-6 bg-primary-muted rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 xl:w-8 xl:h-8 2xl:w-10 2xl:h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-text mb-3">Thank you!</h2>
            <p className="text-base xl:text-lg 2xl:text-xl text-text-muted">
              We&apos;ve received your enquiry and will get back to you within 24 hours.
            </p>
          </div>
        ) : (
          <>
            {isTransitionComplete && (
              <SplitTextReveal
                text="Let's set up your vending solution"
                className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-text leading-tight mb-8 sm:mb-12 xl:mb-14 2xl:mb-16"
                as="h2"
                delay={1.2}
                duration={0.8}
                stagger={0.01}
              />
            )}

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 xl:space-y-8 2xl:space-y-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8 2xl:gap-10">
                <div>
                  <input type="text" name="name" placeholder="Name *" value={formData.name} onChange={handleChange} className={inputClass("name")} maxLength={50} />
                  {fieldError("name")}
                </div>
                <div>
                  <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleChange} className={inputClass("email")} />
                  {fieldError("email")}
                </div>
                <div>
                  <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className={inputClass("phone")} maxLength={15} />
                  {fieldError("phone")}
                </div>
                <div>
                  <input type="text" name="city" placeholder="City *" value={formData.city} onChange={handleChange} className={inputClass("city")} maxLength={100} />
                  {fieldError("city")}
                </div>
              </div>

              <div>
                <select name="interestedIn" value={formData.interestedIn} onChange={handleChange} className={inputClass("interestedIn")}>
                  <option value="">I&apos;m interested in... *</option>
                  {interestedOptions.map((option) => (
                    <option key={option} value={option} className="text-black">
                      {option}
                    </option>
                  ))}
                </select>
                {fieldError("interestedIn")}
              </div>

              <div>
                <textarea name="description" placeholder="Tell us about your requirement... *" value={formData.description} onChange={handleChange} rows={4} className={inputClass("description")} maxLength={1000} />
                {fieldError("description")}
              </div>

              {submitError && (
                <div className="p-4 xl:p-5 2xl:p-6 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm xl:text-base 2xl:text-lg text-red-600">{submitError}</p>
                </div>
              )}

              <div className="pt-4 xl:pt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                  <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
                    <svg className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" viewBox="0 0 24 24" fill="none">
                      <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" viewBox="0 0 24 24" fill="none">
                      <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
