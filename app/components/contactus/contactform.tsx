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
import { site, phoneHref, emailHref, mapsHref, mapsEmbedHref } from "../../lib/site";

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

const btnClass =
  "group relative flex items-center justify-between gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface";

const Arrow = () => (
  <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
    <svg className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" viewBox="0 0 24 24" fill="none">
      <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <svg className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" viewBox="0 0 24 24" fill="none">
      <path d="M4 12H20M20 12L14 6M20 12L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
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

  const validators: Record<keyof ContactFormData, (v: string) => string | undefined> = {
    name: validateName,
    email: validateEmail,
    phone: validatePhone,
    city: validateCity,
    interestedIn: validateInterestedIn,
    description: validateProjectDescription,
  };
  const fieldOrder = Object.keys(validators) as (keyof ContactFormData)[];

  const validateAll = (): boolean => {
    const next: FormErrors = {};
    for (const f of fieldOrder) next[f] = validators[f](formData[f]);
    setErrors(next);
    const firstBad = fieldOrder.find((f) => next[f]);
    if (firstBad) {
      (formRef.current?.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
    }
    return !firstBad;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const name = e.target.name as keyof ContactFormData;
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // once a field shows an error, re-check live so it clears as soon as it is fixed
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const name = e.target.name as keyof ContactFormData;
    const value = e.target.value.trim();
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
  };

  const buildMessage = () =>
    [
      "New enquiry from the Vendooz website",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone && `Phone: ${formData.phone}`,
      `City: ${formData.city}`,
      `Interested in: ${formData.interestedIn}`,
      `Details: ${formData.description}`,
    ]
      .filter(Boolean)
      .join("\n");

  const sendVia = (channel: "email" | "whatsapp") => {
    if (!validateAll()) return;
    const text = encodeURIComponent(buildMessage());
    if (channel === "whatsapp") {
      const number = site.phone.replace(/\D/g, "");
      window.open(`https://wa.me/${number}?text=${text}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(`Enquiry: ${formData.interestedIn}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${text}`;
    }
  };

  const inputClass = (field: keyof ContactFormData) =>
    `w-full px-4 py-2.5 xl:px-5 xl:py-3 text-base xl:text-lg border focus:outline-none bg-surface placeholder-gray-400 text-text transition-colors duration-200 ${
      errors[field]
        ? "border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-400"
        : "border-border focus:border-primary focus:ring-1 focus:ring-primary-muted"
    }`;

  // props shared by every control: wiring, a11y and blur validation
  const common = (field: keyof ContactFormData) => ({
    id: `cf-${field}`,
    name: field,
    value: formData[field],
    onChange: handleChange,
    onBlur: handleBlur,
    className: inputClass(field),
    "aria-invalid": errors[field] ? (true as const) : undefined,
    "aria-describedby": errors[field] ? `cf-${field}-error` : undefined,
  });

  const labelFor = (field: keyof ContactFormData, text: string, required = true) => (
    <label htmlFor={`cf-${field}`} className="block mb-1.5 text-sm xl:text-base font-medium text-text">
      {text}
      {required && (
        <span className="text-red-500 ml-1" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );

  const fieldError = (field: keyof ContactFormData) =>
    errors[field] && (
      <p id={`cf-${field}-error`} role="alert" className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
        {errors[field]}
      </p>
    );

  return (
    <div className="bg-surface">
      <div className="px-4 sm:px-8 xl:px-10 2xl:px-12 py-6 xl:py-8 max-w-screen mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 lg:min-h-[calc(100vh-13rem)]">
        {/* Left: contact info + map (below the form on mobile) */}
        <aside className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-6 xl:gap-8">
          <h2 className="flex items-center gap-3 uppercase text-sm xl:text-base 2xl:text-lg text-text-muted">
            <span className="w-2.5 h-2.5 xl:w-3 xl:h-3 bg-primary rounded-full inline-block"></span>
            Contact us
          </h2>

          <div className="space-y-1 shrink-0">
            <a href={phoneHref} className="block text-xl xl:text-2xl 2xl:text-3xl font-medium text-text hover:text-primary transition-colors">
              {site.phone}
            </a>
            <a href={emailHref} className="block text-xl xl:text-2xl 2xl:text-3xl font-medium text-text hover:text-primary transition-colors break-all">
              {site.email}
            </a>
          </div>

          <div>
            <h3 className="text-sm xl:text-base 2xl:text-lg text-text-subtle">Corporate Office</h3>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-1 block text-base xl:text-lg 2xl:text-xl text-text-muted hover:text-primary transition-colors">
              {site.address.line}, {site.address.city}-{site.address.postalCode}
            </a>
          </div>

          <div className="w-full h-64 lg:h-auto lg:flex-1 lg:min-h-[14rem] border border-border overflow-hidden">
            <iframe
              title="Vendooz office location on Google Maps"
              src={mapsEmbedHref}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </aside>

        {/* Right: heading + form */}
        <div className="lg:col-span-7 order-1 lg:order-2">
            {isTransitionComplete ? (
<SplitTextReveal
                text="Let's set up your vending solution"
                className="text-3xl sm:text-4xl xl:text-5xl font-bold text-text leading-tight mb-5 xl:mb-6"
                as="h1"
                delay={1.2}
                duration={0.8}
                stagger={0.01}
              />
) : (
<h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-text leading-tight mb-5 xl:mb-6 opacity-0">Let&apos;s set up your vending solution</h1>
)}

            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="space-y-4 xl:space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 xl:gap-5">
                <div>
                  {labelFor("name", "Name")}
                  <input {...common("name")} type="text" placeholder="Your full name" autoComplete="name" required minLength={2} maxLength={50} />
                  {fieldError("name")}
                </div>
                <div>
                  {labelFor("email", "Email")}
                  <input {...common("email")} type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" required maxLength={254} />
                  {fieldError("email")}
                </div>
                <div>
                  {labelFor("phone", "Phone", false)}
                  <input {...common("phone")} type="tel" placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" minLength={7} maxLength={20} />
                  {fieldError("phone")}
                </div>
                <div>
                  {labelFor("city", "City")}
                  <input {...common("city")} type="text" placeholder="e.g. Ahmedabad" autoComplete="address-level2" required minLength={2} maxLength={100} />
                  {fieldError("city")}
                </div>
              </div>

              <div>
                {labelFor("interestedIn", "I'm interested in")}
                <select {...common("interestedIn")} required>
                  <option value="">Select a service</option>
                  {interestedOptions.map((option) => (
                    <option key={option} value={option} className="text-black">
                      {option}
                    </option>
                  ))}
                </select>
                {fieldError("interestedIn")}
              </div>

              <div>
                {labelFor("description", "Tell us about your requirement")}
                <textarea {...common("description")} placeholder="Location type, expected footfall, preferred products..." rows={3} required minLength={10} maxLength={1000} />
                {fieldError("description")}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:justify-end gap-4">
                <button type="button" onClick={() => sendVia("email")} className={btnClass}>
                  <span>Send via Email</span>
                  <Arrow />
                </button>
                <button type="button" onClick={() => sendVia("whatsapp")} className={btnClass}>
                  <span>Send via WhatsApp</span>
                  <Arrow />
                </button>
              </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
