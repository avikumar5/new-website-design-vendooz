import disposableDomains from "disposable-email-domains";

// Validation functions
export const validateName = (name: string): string | undefined => {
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

export const validateEmail = (email: string): string | undefined => {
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

export const validatePhone = (phone: string): string | undefined => {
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

export const validateCity = (city: string): string | undefined => {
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
