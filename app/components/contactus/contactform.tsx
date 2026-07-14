"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import disposableDomains from "disposable-email-domains";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  aboutProject: string;
  interestedIn: string;
  city: string;
  budget: string;
  timeline: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  aboutProject?: string;
  interestedIn?: string;
  city?: string;
}

const ContactForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    aboutProject: "",
    interestedIn: "",
    city: "",
    budget: "",
    timeline: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isValidating, setIsValidating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const pathname = usePathname();

  // Refs for animations
  const headerRef = useRef<HTMLElement>(null);
  const mainContentRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);

  const steps = [
    { number: 1, title: "Contact information" },
    { number: 2, title: "Project details" },
    { number: 3, title: "Booking" },
  ];

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const interestedOptions = [
    "Residential Design",
    "Commercial Space",
    "Interior Design",
    "Architecture",
    "Renovation",
    "Consultation",
  ];

  // Validation functions
  const validateName = (name: string): string | undefined => {
    if (!name) {
      return "Name is required";
    }

    if (name.length > 50) {
      return "Name must be less than 50 characters";
    }

    const nameRegex = /^[a-zA-Z\s\-'.]+$/;
    if (!nameRegex.test(name)) {
      return "Name should only contain letters, spaces, hyphens, apostrophes, and periods";
    }

    if (name.trim().length === 0) {
      return "Name cannot be only spaces";
    }

    return undefined;
  };

  const validateEmail = (email: string): string | undefined => {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      return "Email is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return "Please enter a valid email address";
    }

    const domain = trimmedEmail.split("@")[1];
    if (disposableDomains.includes(domain)) {
      return "Please use a permanent email address";
    }

    return undefined;
  };

  const validatePhone = (phone: string): string | undefined => {
    if (!phone.trim()) {
      return undefined;
    }

    if (phone.length > 15) {
      return "Phone number must be less than 15 characters";
    }

    const phoneRegex = /^[\d\s\-\(\)\+]+$/;
    if (!phoneRegex.test(phone)) {
      return "Please enter a valid phone number";
    }

    return undefined;
  };

  const validateCity = (city: string): string | undefined => {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      return "City is required";
    }

    if (trimmedCity.length > 100) {
      return "City name must be less than 100 characters";
    }

    const cityRegex = /^[a-zA-Z\s\-']+$/;
    if (!cityRegex.test(trimmedCity)) {
      return "City should only contain letters, spaces, hyphens, and apostrophes";
    }

    return undefined;
  };

  const validateProjectDescription = (
    description: string,
  ): string | undefined => {
    const trimmedDescription = description.trim();

    if (!trimmedDescription) {
      return "Project description is required";
    }

    if (trimmedDescription.length < 10) {
      return "Please provide at least 10 characters describing your project";
    }

    if (trimmedDescription.length > 1000) {
      return "Project description must be less than 1000 characters";
    }

    return undefined;
  };

  const validateInterestedIn = (value: string): string | undefined => {
    if (!value) {
      return "Please select what you are interested in";
    }
    return undefined;
  };

  const sanitizeInput = (input: string): string => {
    return input.replace(/<[^>]*>/g, "").trim();
  };

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (step === 1) {
      const nameError = validateName(formData.name);
      if (nameError) {
        newErrors.name = nameError;
        isValid = false;
      }

      const emailError = validateEmail(formData.email);
      if (emailError) {
        newErrors.email = emailError;
        isValid = false;
      }

      const phoneError = validatePhone(formData.phone);
      if (phoneError) {
        newErrors.phone = phoneError;
        isValid = false;
      }
    }

    if (step === 2) {
      const interestedError = validateInterestedIn(formData.interestedIn);
      if (interestedError) {
        newErrors.interestedIn = interestedError;
        isValid = false;
      }

      const cityError = validateCity(formData.city);
      if (cityError) {
        newErrors.city = cityError;
        isValid = false;
      }

      const projectError = validateProjectDescription(formData.aboutProject);
      if (projectError) {
        newErrors.aboutProject = projectError;
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const splitTextIntoWords = (element: HTMLElement) => {
    if (!element) return;
    const text = element.innerText;
    element.innerHTML = "";

    text.split(" ").forEach((word, index) => {
      const span = document.createElement("span");
      span.innerText = word;
      span.style.display = "inline-block";
      span.style.marginRight = "0.25em"; // Add space between words
      element.appendChild(span);
    });
  };
  const animateStepContent = (stepNumber: number) => {
    const currentSectionRef =
      stepNumber === 1
        ? section1Ref
        : stepNumber === 2
          ? section2Ref
          : section3Ref;
    const section = currentSectionRef.current;
    if (!section) return;

    const headings = section.querySelectorAll("h1, h2, h3, h4, h5, h6");
    const paragraphs = section.querySelectorAll("p, span, label");

    // Split headings into words
    headings.forEach((heading) => splitTextIntoWords(heading as HTMLElement));

    // Split paragraphs into words (or keep letters if you prefer)
    paragraphs.forEach((p) => splitTextIntoWords(p as HTMLElement));

    // Set initial state for words
    gsap.set(
      section.querySelectorAll(
        "h1 > span, h2 > span, h3 > span, h4 > span, h5 > span, h6 > span",
      ),
      {
        y: 100,
        opacity: 0,
      },
    );

    gsap.set(section.querySelectorAll("p > span, label > span"), {
      y: 50,
      opacity: 0,
    });

    gsap.set(
      section.querySelectorAll(
        "form, .space-y-6, .space-y-8, .space-y-4, input, textarea, select, button, .bg-gray-50, .border-2",
      ),
      {
        y: 60,
        opacity: 0,
      },
    );

    // Animate words with stagger
    gsap.to(
      section.querySelectorAll(
        "h1 > span, h2 > span, h3 > span, h4 > span, h5 > span, h6 > span",
      ),
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08, // Stagger between words (adjust timing as needed)
        delay: 1,
      },
    );

    gsap.to(section.querySelectorAll("p > span, label > span"), {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.05, // Stagger for paragraph words
      delay: 1.2,
    });

    gsap.to(
      section.querySelectorAll("form, .space-y-6, .space-y-8, .space-y-4"),
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        delay: 1.4,
      },
    );

    gsap.to(section.querySelectorAll("input, textarea, select, button"), {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.1,
      delay: 1.6,
    });

    gsap.to(section.querySelectorAll(".bg-gray-50, .border-2"), {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
      delay: 1.8,
    });
  };

  useEffect(() => {
    const tl = gsap.timeline();

    if (headerRef.current) {
      gsap.set(headerRef.current, { y: -100, opacity: 0 });
      tl.to(headerRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.4,
        ease: "power3.out",
      });
    }

    tl.call(() => animateStepContent(currentStep), [], 0.2);
  }, []);

  useEffect(() => {
    if (currentStep > 1) {
      const timer = setTimeout(() => {
        animateStepContent(currentStep);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    let processedValue = value;
    if (name === "name") {
      processedValue = value.replace(/<[^>]*>/g, "");
    } else {
      processedValue = sanitizeInput(value);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleNext = () => {
    setIsValidating(true);

    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      }
    }

    setIsValidating(false);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  // Submit to Payload CMS
  const submitToPayload = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_PAYLOAD_API_URL || "http://localhost:3000";

      const response = await fetch(`${apiUrl}/api/contact-submissions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          interestedIn: formData.interestedIn,
          city: formData.city.trim(),
          description: formData.aboutProject.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit form");
      }

      const data = await response.json();
      console.log("Form submitted successfully:", data);

      // Move to step 3 (success page)
      setCurrentStep(3);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "An error occurred while submitting the form. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateStep(2)) {
      submitToPayload();
    }
  };

  const getSectionWidth = (step: number) => {
    if (currentStep === step) return "lg:w-3/5 w-full";
    return "lg:w-1/5 w-full";
  };

  const getSectionOpacity = (step: number) => {
    if (currentStep === step) return "opacity-100";
    if (currentStep > step) return "opacity-50";
    return "opacity-30";
  };

  const getInputClassName = (fieldName: string) => {
    const hasError = errors[fieldName as keyof FormErrors];
    const baseClasses =
      "w-full px-4 py-3 xl:px-5 xl:py-4 2xl:px-6 2xl:py-5 text-base xl:text-lg 2xl:text-xl border focus:outline-none bg-transparent placeholder-gray-400 text-text transition-colors duration-200";

    if (hasError) {
      return `${baseClasses} border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-400`;
    }

    return `${baseClasses} border-border focus:border-primary focus:ring-1 focus:ring-primary-muted`;
  };

  return (
    <div className=" bg-surface">
      {/* Main Content */}
      <div
        ref={mainContentRef}
        className="flex flex-col lg:flex-row   transition-all duration-700 ease-in-out relative"
      >
        <div className="absolute inset-0 z-index: -1 lg:flex hidden pointer-events-none">
          <div
            className={`${getSectionWidth(1)} border-r border-border`}
          ></div>
          <div
            className={`${getSectionWidth(2)} border-r border-border`}
          ></div>
          <div className={`${getSectionWidth(3)}`}></div>
        </div>

        {/* Section 1: Contact Information */}
        <div
          ref={section1Ref}
          className={`${getSectionWidth(1)} ${getSectionOpacity(1)} transition-all duration-700 ease-in-out px-4 sm:px-8 xl:px-10 2xl:px-12 py-4 xl:py-6 2xl:py-8 overflow-hidden ${currentStep !== 1 ? "hidden lg:flex lg:flex-col lg:items-start lg:justify-start" : "block"}`}
        >
          <div className="flex items-center mb-8 xl:mb-10 2xl:mb-12">
            <div
              className={`w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full transition-colors duration-300 ${1 === currentStep
                ? "bg-accent"
                : 1 < currentStep
                  ? "bg-primary"
                  : "bg-surface-2"
                }`}
            ></div>
            <span
              className={`ml-3 xl:ml-4 2xl:ml-5 text-sm xl:text-base 2xl:text-lg font-bold transition-colors duration-300 ${1 === currentStep
                ? "text-text"
                : 1 < currentStep
                  ? "text-primary"
                  : "text-text-subtle"
                }`}
            >
              Contact information
            </span>
          </div>

          <div className={`${currentStep === 1 ? "block" : "hidden"}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-text leading-tight mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
              Let&apos;s get started with your contact information
            </h2>

            <form className="space-y-6 xl:space-y-8 2xl:space-y-10 max-w-screen mx-auto">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={getInputClassName("name")}
                  maxLength={50}
                  required
                />
                {errors.name && (
                  <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={getInputClassName("email")}
                  required
                />
                {errors.email && (
                  <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={getInputClassName("phone")}
                  maxLength={15}
                />
                {errors.phone && (
                  <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="pt-8 xl:pt-10 2xl:pt-12 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={isValidating}
                  className="group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isValidating ? "Validating..." : "Next"}</span>
                  <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
                    <svg
                      className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M4 12H20M20 12L14 6M20 12L14 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg
                      className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M4 12H20M20 12L14 6M20 12L14 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Section 2: Project Details */}
        <div
          ref={section2Ref}
          className={`${getSectionWidth(2)} ${getSectionOpacity(2)} transition-all duration-700 ease-in-out px-4 sm:px-8 xl:px-10 2xl:px-12 py-4 xl:py-6 2xl:py-8 overflow-hidden ${currentStep !== 2 ? "hidden lg:flex lg:flex-col lg:items-start lg:justify-start" : "block"}`}
        >
          <div className="flex items-center mb-8 xl:mb-10 2xl:mb-12">
            {currentStep === 2 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center gap-2 text-text-muted hover:text-text transition-colors mr-4 xl:mr-5 2xl:mr-6"
              >
                <svg
                  className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}
            <div
              className={`w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full transition-colors duration-300 ${2 === currentStep
                ? "bg-accent"
                : 2 < currentStep
                  ? "bg-primary"
                  : "bg-surface-2"
                }`}
            ></div>
            <span
              className={`ml-3 xl:ml-4 2xl:ml-5 text-sm xl:text-base 2xl:text-lg transition-colors duration-300 ${2 === currentStep
                ? "text-text font-bold"
                : 2 < currentStep
                  ? "text-primary font-bold"
                  : "text-text-subtle"
                }`}
            >
              Project details
            </span>
          </div>

          <div className={`${currentStep === 2 ? "block" : "hidden"}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-text leading-tight mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
              Tell us about your project
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-6 xl:space-y-8 2xl:space-y-10 max-w-screen mx-auto"
            >
              <div>
                <select
                  name="interestedIn"
                  value={formData.interestedIn}
                  onChange={handleInputChange}
                  className={getInputClassName("interestedIn")}
                  required
                >
                  <option value="">I&apos;m interested in... *</option>
                  {interestedOptions.map((option) => (
                    <option key={option} value={option} className="text-black">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.interestedIn && (
                  <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
                    {errors.interestedIn}
                  </p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  name="city"
                  placeholder="City *"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={getInputClassName("city")}
                  maxLength={100}
                  required
                />
                {errors.city && (
                  <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  name="aboutProject"
                  placeholder="Tell us about your project... *"
                  value={formData.aboutProject}
                  onChange={handleInputChange}
                  rows={4}
                  className={getInputClassName("aboutProject")}
                  maxLength={1000}
                  required
                />
                {errors.aboutProject && (
                  <p className="mt-1 xl:mt-2 text-sm xl:text-base 2xl:text-lg text-red-600">
                    {errors.aboutProject}
                  </p>
                )}
              </div>

              {submitError && (
                <div className="p-4 xl:p-5 2xl:p-6 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm xl:text-base 2xl:text-lg text-red-600">
                    {submitError}
                  </p>
                </div>
              )}

              <div className="pt-8 xl:pt-10 2xl:pt-12 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-300 bg-white text-gray-900 text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                  <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-gray-200 group-hover:bg-gray-300 transition-colors duration-300 overflow-hidden">
                    <svg
                      className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M4 12H20M20 12L14 6M20 12L14 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg
                      className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M4 12H20M20 12L14 6M20 12L14 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Section 3: Success Page */}
        <div
          ref={section3Ref}
          className={`${getSectionWidth(3)} ${getSectionOpacity(3)} transition-all duration-700 ease-in-out px-4 sm:px-8 xl:px-10 2xl:px-12 py-4 xl:py-6 2xl:py-8 overflow-hidden ${currentStep !== 3 ? "hidden lg:flex lg:flex-col lg:items-start lg:justify-start" : "block"}`}
        >
          <div className="flex items-center mb-8 xl:mb-10 2xl:mb-12">
            {currentStep === 3 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center gap-2 text-text-muted hover:text-text transition-colors mr-4 xl:mr-5 2xl:mr-6"
              >
                <svg
                  className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}
            <div
              className={`w-3 h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full transition-colors duration-300 ${3 === currentStep
                ? "bg-accent"
                : 3 < currentStep
                  ? "bg-primary"
                  : "bg-surface-2"
                }`}
            ></div>
            <span
              className={`ml-3 xl:ml-4 2xl:ml-5 text-sm xl:text-base 2xl:text-lg transition-colors duration-300 ${3 === currentStep
                ? "text-text font-bold"
                : 3 < currentStep
                  ? "text-primary font-bold"
                  : "text-text-subtle"
                }`}
            >
              Booking
            </span>
          </div>

          <div className={`${currentStep === 3 ? "block" : "hidden"}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-text leading-tight mb-8 sm:mb-12 xl:mb-14 2xl:mb-16">
              Schedule your consultation
            </h2>

            <div className="space-y-8 xl:space-y-10 2xl:space-y-12 max-w-screen mx-auto">
              <div className="text-center p-6 xl:p-8 2xl:p-10 border-2 border-dashed border-border rounded-lg xl:rounded-xl 2xl:rounded-2xl">
                <div className="w-14 h-14 xl:w-16 xl:h-16 2xl:w-20 2xl:h-20 mx-auto mb-4 xl:mb-5 2xl:mb-6 bg-primary-muted rounded-full flex items-center justify-center">
                  <svg
                    className="w-7 h-7 xl:w-8 xl:h-8 2xl:w-10 2xl:h-10 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl xl:text-2xl 2xl:text-3xl font-medium text-text mb-2 xl:mb-3 2xl:mb-4">
                  Thank You!
                </h3>
                <p className="text-base xl:text-lg 2xl:text-xl text-text-muted mb-6 xl:mb-7 2xl:mb-8">
                  Your project details have been submitted successfully.
                </p>

                <div className="space-y-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      // Add your download portfolio logic here
                      console.log("Download portfolio");
                    }}
                    className="group relative flex items-center gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 px-5 sm:px-6 xl:px-7 2xl:px-9 py-2.5 sm:py-3 xl:py-3.5 2xl:py-4 rounded-full border border-gray-700 bg-surface-2 text-text text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium transition-all duration-300 hover:bg-surface"
                  >
                    <span>Download Portfolio</span>
                    <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-full bg-surface group-hover:bg-surface-2 transition-colors duration-300 overflow-hidden">
                      <svg
                        className="absolute left-1/2 -translate-x-1/2 opacity-100 group-hover:opacity-0 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 12H20M20 12L14 6M20 12L14 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <svg
                        className="absolute left-full opacity-0 group-hover:left-1/2 group-hover:opacity-100 -translate-x-1/2 transition-all duration-300 w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 12H20M20 12L14 6M20 12L14 18"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </button>
                </div>
              </div>

              <div className="bg-surface p-6 xl:p-7 2xl:p-8 rounded-lg xl:rounded-xl 2xl:rounded-2xl">
                <h4 className="font-medium text-base xl:text-lg 2xl:text-xl text-text mb-3 xl:mb-4 2xl:mb-5">
                  What&apos;s Next?
                </h4>
                <ul className="space-y-2 xl:space-y-3 2xl:space-y-4 text-sm xl:text-base 2xl:text-lg text-text-muted">
                  <li className="flex items-start">
                    <span className="w-2 h-2 xl:w-2.5 xl:h-2.5 2xl:w-3 2xl:h-3 bg-primary rounded-full mt-2 mr-3 xl:mr-4 2xl:mr-5 flex-shrink-0"></span>
                    We&apos;ll review your project details within 24 hours
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 xl:w-2.5 xl:h-2.5 2xl:w-3 2xl:h-3 bg-primary rounded-full mt-2 mr-3 xl:mr-4 2xl:mr-5 flex-shrink-0"></span>
                    Schedule a consultation call to discuss your vision
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 xl:w-2.5 xl:h-2.5 2xl:w-3 2xl:h-3 bg-primary rounded-full mt-2 mr-3 xl:mr-4 2xl:mr-5 flex-shrink-0"></span>
                    Receive a custom proposal for your project
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
