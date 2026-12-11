import disposableDomains from "disposable-email-domains";

// Validation functions
export const validateName = (name: string): string | undefined => {
  const value = name.trim();
  if (!value) return "Name is required";
  if (value.length < 2) return "Name must be at least 2 characters";
  if (value.length > 50) return "Name must be 50 characters or fewer";
  if (!/^[\p{L}\p{M}\s\-'.]+$/u.test(value)) {
    return "Name can only contain letters, spaces, hyphens, apostrophes and periods";
  }
  return undefined;
};

export const validateEmail = (email: string): string | undefined => {
  const trimmedEmail = email.trim().toLowerCase();

  if (!trimmedEmail) {
    return "Email is required";
  }

  if (trimmedEmail.length > 254) return "Email is too long";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmedEmail)) {
    return "Please enter a valid email address";
  }

  const domain = trimmedEmail.split("@")[1];
  if (disposableDomains.includes(domain)) {
    return "Please use a permanent email address";
  }

  return undefined;
};

export const validatePhone = (phone: string): string | undefined => {
  const value = phone.trim();
  if (!value) return undefined; // optional
  if (!/^\+?[\d\s\-()]+$/.test(value)) return "Phone can only contain digits, spaces, + - ( )";
  const digits = value.replace(/\D/g, "").length;
  if (digits < 7 || digits > 15) return "Enter a valid phone number (7 to 15 digits)";
  return undefined;
};

export const validateCity = (city: string): string | undefined => {
  const trimmedCity = city.trim();

  if (!trimmedCity) {
    return "City is required";
  }

  if (trimmedCity.length < 2) {
    return "City must be at least 2 characters";
  }

  if (trimmedCity.length > 100) {
    return "City name must be less than 100 characters";
  }

  const cityRegex = /^[\p{L}\p{M}\s\-'.]+$/u;
  if (!cityRegex.test(trimmedCity)) {
    return "City should only contain letters, spaces, hyphens, and apostrophes";
  }

  return undefined;
};

export const validateProjectDescription = (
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

export const validateInterestedIn = (value: string): string | undefined => {
  if (!value) {
    return "Please select what you are interested in";
  }
  return undefined;
};
