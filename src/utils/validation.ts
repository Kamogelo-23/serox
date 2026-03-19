export const validateEmail = (email: string): boolean => {
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 7;
};

export const sanitizeInput = (input: string): string => {
  return input.trim().slice(0, 1000);
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `+27${cleaned.slice(1)}`;
  }
  return phone;
};

export const formatDate = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const isValidContactForm = (data: {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.push("Please provide a valid email address");
  }

  if (data.phone && data.phone.trim().length > 0 && !validatePhone(data.phone)) {
    errors.push("Please provide a valid phone number");
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push("Message must be at least 10 characters long");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
