import { interestOptions } from "@/lib/constants";

export type LeadFormValues = {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
};

export type LeadFormErrors = Partial<Record<keyof LeadFormValues, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9()\-\s]{7,}$/;

export function validateLeadForm(values: LeadFormValues) {
  const errors: LeadFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!phonePattern.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.interest.trim()) {
    errors.interest = "Please choose your interest.";
  } else if (!interestOptions.includes(values.interest as (typeof interestOptions)[number])) {
    errors.interest = "Please choose a valid interest option.";
  }

  return errors;
}
