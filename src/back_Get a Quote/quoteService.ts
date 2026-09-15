import { createClient } from "@/lib/supabase/client";
import { GetQuoteInquiry } from "@/types/database";

export interface QuotePayload {
  branch: string;
  customer_name: string;
  phone: string;
  email?: string | null;
  product: string;
  quantity?: string | null;
  delivery_location?: string | null;
  urgency?: string | null;
  preferred_contact?: string | null;
  message: string;
}

export interface ValidationErrors {
  branch?: string;
  customer_name?: string;
  phone?: string;
  email?: string;
  product?: string;
  message?: string;
}

/**
 * Validates the Get a Quote form inputs
 */
export function validateQuotePayload(payload: QuotePayload): ValidationErrors {
  const errors: ValidationErrors = {};

  // Branch required
  if (!payload.branch || !payload.branch.trim()) {
    errors.branch = "Please select a branch location.";
  }

  // Customer Name required
  if (!payload.customer_name || !payload.customer_name.trim()) {
    errors.customer_name = "Full name is required.";
  } else if (payload.customer_name.trim().length < 2) {
    errors.customer_name = "Name must be at least 2 characters long.";
  }

  // Phone required & Indian number format check
  if (!payload.phone || !payload.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else {
    const cleanPhone = payload.phone.replace(/[^0-9+]/g, "");
    const digitsOnly = cleanPhone.replace(/[^0-9]/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    }
  }

  // Email validation if provided
  if (payload.email && payload.email.trim() !== "") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
  }

  // Product required
  if (!payload.product || !payload.product.trim()) {
    errors.product = "Please select a product/material.";
  }

  // Message required
  if (!payload.message || !payload.message.trim()) {
    errors.message = "Requirement / message details are required.";
  } else if (payload.message.trim().length < 5) {
    errors.message = "Please provide a brief description of your requirement.";
  }

  return errors;
}

/**
 * Submits quote inquiry directly to Supabase
 */
export async function submitQuoteInquiry(payload: QuotePayload): Promise<{
  success: boolean;
  data?: GetQuoteInquiry;
  error?: string;
}> {
  try {
    const validationErrors = validateQuotePayload(payload);
    if (Object.keys(validationErrors).length > 0) {
      const firstErr = Object.values(validationErrors)[0];
      return { success: false, error: firstErr };
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("get_quote_inquiries")
      .insert([
        {
          branch: payload.branch.trim(),
          customer_name: payload.customer_name.trim(),
          phone: payload.phone.trim(),
          email: payload.email ? payload.email.trim() : null,
          product: payload.product.trim(),
          quantity: payload.quantity ? payload.quantity.trim() : null,
          delivery_location: payload.delivery_location
            ? payload.delivery_location.trim()
            : null,
          urgency: payload.urgency ? payload.urgency.trim() : null,
          preferred_contact: payload.preferred_contact
            ? payload.preferred_contact.trim()
            : "WhatsApp",
          message: payload.message.trim(),
          status: "new",
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("[back_Get a Quote] Supabase insertion error:", error);
      return {
        success: false,
        error: "Unable to submit your enquiry. Please try again.",
      };
    }

    return {
      success: true,
      data: data as GetQuoteInquiry,
    };
  } catch (err: unknown) {
    console.error("[back_Get a Quote] Exception during submission:", err);
    return {
      success: false,
      error: "Unable to submit your enquiry. Please try again.",
    };
  }
}

/**
 * Admin Helper: Fetches inquiries with optional filters
 */
export async function fetchQuoteInquiries(filters?: {
  branch?: string;
  product?: string;
  status?: string;
  search?: string;
}) {
  const supabase = createClient();
  let query = supabase
    .from("get_quote_inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (filters?.branch) {
    query = query.eq("branch", filters.branch);
  }
  if (filters?.product) {
    query = query.eq("product", filters.product);
  }
  if (filters?.status) {
    query = query.eq("status", filters.status);
  }
  if (filters?.search) {
    query = query.or(
      `customer_name.ilike.%${filters.search}%,phone.ilike.%${filters.search}%`
    );
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(error.message);
  }
  return data as GetQuoteInquiry[];
}
