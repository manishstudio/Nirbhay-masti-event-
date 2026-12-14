import { useEffect, useRef, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  CONTACT_PLACEHOLDERS,
  MASCOT_GALLERY_SLOTS,
  SERVICES,
} from '../data/siteContent';

interface ContactSectionProps {
  selectedEventType: string;
  selectedService?: string;
  selectedMascot?: string;
  onClearExternalSelections?: () => void;
}

interface FormState {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  selectedMascot: string;
  message: string;
  /** Honeypot spam-protection field — must remain empty for legitimate submissions. */
  _gotcha: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  eventType?: string;
}

interface EnquirySubmissionPayload {
  _subject: string;
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  selectedService?: string;
  selectedMascot?: string;
  message: string;
  _gotcha: string;
  [key: string]: string | undefined;
}

function parseFormspreeFormId(rawEndpoint: unknown): string | null {
  if (typeof rawEndpoint !== 'string') return null;

  const trimmed = rawEndpoint.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (
    lower.includes('your_form_id') ||
    lower.includes('your_formspree') ||
    lower.includes('my_formspree') ||
    lower.includes('placeholder')
  ) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const isFormspreeHost =
      parsed.hostname === 'formspree.io' ||
      parsed.hostname.endsWith('.formspree.io');
    if (parsed.protocol !== 'https:' || !isFormspreeHost) {
      return null;
    }

    const match = parsed.pathname.match(/^\/f\/([a-zA-Z0-9_-]+)\/?$/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

function sanitizeInput(value: string, maxLength: number, allowNewlines = false): string {
  const cleaned = allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ');
  return cleaned.trim().slice(0, maxLength);
}

interface EnquiryFormShellProps extends ContactSectionProps {
  isConfigured: boolean;
  isSubmitting: boolean;
  succeeded: boolean;
  providerErrors: ReturnType<typeof useForm<EnquirySubmissionPayload>>[0]['errors'];
  onSubmitPayload?: (payload: EnquirySubmissionPayload) => Promise<void>;
  onResetProvider?: () => void;
}

function ConnectedEnquiryForm({
  formspreeId,
  ...props
}: ContactSectionProps & { formspreeId: string }) {
  const [formspreeState, submitToFormspree, resetFormspree] =
    useForm<EnquirySubmissionPayload>(formspreeId);

  return (
    <EnquiryFormShell
      {...props}
      isConfigured
      isSubmitting={formspreeState.submitting}
      succeeded={formspreeState.succeeded}
      providerErrors={formspreeState.errors}
      onSubmitPayload={submitToFormspree}
      onResetProvider={resetFormspree}
    />
  );
}

export function ContactSection(props: ContactSectionProps) {
  const formspreeId = parseFormspreeFormId(
    import.meta.env.VITE_FORMSPREE_ENDPOINT
  );

  if (formspreeId) {
    return <ConnectedEnquiryForm {...props} formspreeId={formspreeId} />;
  }

  return (
    <EnquiryFormShell
      {...props}
      isConfigured={false}
      isSubmitting={false}
      succeeded={false}
      providerErrors={null}
    />
  );
}

function EnquiryFormShell({
  selectedEventType,
  selectedService = '',
  selectedMascot = '',
  onClearExternalSelections,
  isConfigured,
  isSubmitting,
  succeeded,
  providerErrors,
  onSubmitPayload,
  onResetProvider,
}: EnquiryFormShellProps) {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    phone: '',
    eventType: selectedEventType || '',
    eventDate: '',
    eventLocation: '',
    selectedMascot: selectedMascot || '',
    message: '',
    _gotcha: '',
  });
  const [activeServiceContext, setActiveServiceContext] = useState<string>(
    selectedService || ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [clientError, setClientError] = useState<string>('');

  const isSubmittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const eventTypeSelectRef = useRef<HTMLSelectElement | null>(null);

  useEffect(() => {
    if (!succeeded) return;

    setFormState({
      name: '',
      phone: '',
      eventType: '',
      eventDate: '',
      eventLocation: '',
      selectedMascot: '',
      message: '',
      _gotcha: '',
    });
    setActiveServiceContext('');
    setErrors({});
    setClientError('');
    onClearExternalSelections?.();
  }, [succeeded, onClearExternalSelections]);

  useEffect(() => {
    if (selectedEventType) {
      setFormState((prev) => ({ ...prev, eventType: selectedEventType }));
      setErrors((prev) => ({ ...prev, eventType: undefined }));
      if (succeeded) {
        onResetProvider?.();
      }
    }
  }, [selectedEventType, succeeded, onResetProvider]);

  useEffect(() => {
    if (selectedService) {
      setActiveServiceContext(selectedService);
      if (succeeded) {
        onResetProvider?.();
      }
    }
  }, [selectedService, succeeded, onResetProvider]);

  useEffect(() => {
    if (selectedMascot) {
      setFormState((prev) => ({ ...prev, selectedMascot }));
      if (succeeded) {
        onResetProvider?.();
      }
    }
  }, [selectedMascot, succeeded, onResetProvider]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (clientError) {
      setClientError('');
    }
    if (succeeded) {
      onResetProvider?.();
    }
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const cleanName = sanitizeInput(formState.name, 120);
    if (!cleanName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (cleanName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    const cleanedPhone = formState.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (!/^\+?[0-9]{10,15}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit phone number (with optional country code).';
    }

    if (!formState.eventType) {
      nextErrors.eventType = 'Please choose an event type.';
    }

    return nextErrors;
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    if (nextErrors.name) {
      nameInputRef.current?.focus();
    } else if (nextErrors.phone) {
      phoneInputRef.current?.focus();
    } else if (nextErrors.eventType) {
      eventTypeSelectRef.current?.focus();
    }
  };

  const submitEnquiry = async () => {
    if (!isConfigured || !onSubmitPayload) return;
    if (isSubmittingRef.current || isSubmitting) return;

    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setClientError('');
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setClientError('');

    if (formState._gotcha.trim().length > 0) {
      setClientError(
        'Submission blocked by spam protection. Please refresh and try again.'
      );
      return;
    }

    const sanitizedName = sanitizeInput(formState.name, 120);
    const sanitizedPhone = sanitizeInput(formState.phone, 24);
    const sanitizedEventType = sanitizeInput(formState.eventType, 100);
    const sanitizedEventDate = sanitizeInput(formState.eventDate, 32);
    const sanitizedLocation = sanitizeInput(formState.eventLocation, 160);
    const sanitizedService = sanitizeInput(activeServiceContext, 100);
    const sanitizedMascot = sanitizeInput(formState.selectedMascot, 100);
    const sanitizedMessage = sanitizeInput(formState.message, 2000, true);

    const payload: EnquirySubmissionPayload = {
      _subject: `New Event Enquiry: ${sanitizedEventType} — ${sanitizedName}`,
      name: sanitizedName,
      phone: sanitizedPhone,
      eventType: sanitizedEventType,
      eventDate: sanitizedEventDate || 'Not specified',
      eventLocation: sanitizedLocation || 'Not specified',
      message: sanitizedMessage || 'No additional message provided',
      _gotcha: '',
    };

    if (sanitizedService) {
      payload.selectedService = sanitizedService;
    }

    if (sanitizedMascot) {
      payload.selectedMascot = sanitizedMascot;
    }

    isSubmittingRef.current = true;
    try {
      await onSubmitPayload(payload);
    } catch {
      setClientError(
        'Unable to reach the email service right now. Please check your connection and try again.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitEnquiry();
  };

  const handleClearSelectionContext = () => {
    setActiveServiceContext('');
    setFormState((prev) => ({ ...prev, selectedMascot: '' }));
    onClearExternalSelections?.();
  };

  const hasProviderError = Boolean(providerErrors);
  const hasSubmissionError = Boolean(clientError) || hasProviderError;
  const hasSelectionContext = Boolean(
    activeServiceContext || formState.selectedMascot
  );

  const inputBaseClass =
    'mt-1.5 block min-h-11 w-full rounded-xl border border-[#240B4F]/18 bg-white px-4 py-2.5 text-sm text-[#1C0D38] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60 midnight:border-white/14 midnight:bg-[#0B0D14] midnight:text-white midnight:placeholder:text-[#64748B] midnight:focus:border-[#22D3EE] midnight:focus:ring-[#22D3EE]/20';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-16 sm:py-20 midnight:bg-[#05060A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Location & Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#EA580C] midnight:text-[#22D3EE]">
              Contact &amp; Enquiry
            </p>
            <h2
              id="contact-heading"
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#1C0D38] [text-wrap:balance] sm:text-4xl midnight:text-white"
            >
              Plan your celebration.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52436E] midnight:text-[#A8B3C7]">
              Share your event details and we will reply with availability.
            </p>

            <div className="mt-7 space-y-4 border-t border-[#240B4F]/10 pt-6 midnight:border-white/10">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C] midnight:text-[#22D3EE]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C0D38] midnight:text-white">
                    Location
                  </h3>
                  <p className="mt-0.5 text-sm text-[#52436E] midnight:text-[#A8B3C7]">
                    {CONTACT_PLACEHOLDERS.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C] midnight:text-[#22D3EE]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C0D38] midnight:text-white">
                    Email
                  </h3>
                  <a
                    href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                    className="mt-0.5 inline-block text-sm font-medium text-[#4C1D95] underline decoration-[#4C1D95]/30 underline-offset-4 transition-colors hover:text-[#EA580C] hover:decoration-[#EA580C] midnight:text-[#22D3EE] midnight:decoration-[#22D3EE]/35 midnight:hover:text-[#F97316]"
                  >
                    {CONTACT_PLACEHOLDERS.businessEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4C1D95] midnight:text-[#94A3B8]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C0D38] midnight:text-white">
                    Phone
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B5A87] midnight:text-[#94A3B8]">
                    {CONTACT_PLACEHOLDERS.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4C1D95] midnight:text-[#94A3B8]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C0D38] midnight:text-white">
                    WhatsApp
                  </h3>
                  <p className="mt-0.5 text-sm text-[#6B5A87] midnight:text-[#94A3B8]">
                    {CONTACT_PLACEHOLDERS.whatsappPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Formspree Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#240B4F]/12 bg-white p-6 sm:p-8 midnight:border-white/10 midnight:bg-[#141722]">
              {hasSelectionContext && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#240B4F]/10 pb-4 text-xs text-[#52436E] sm:text-sm midnight:border-white/10 midnight:text-[#A8B3C7]">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {activeServiceContext && (
                      <span>
                        <span className="font-semibold text-[#1C0D38] midnight:text-white">
                          Service:
                        </span>{' '}
                        {activeServiceContext}
                      </span>
                    )}
                    {activeServiceContext && formState.selectedMascot && (
                      <span aria-hidden="true" className="opacity-40">
                        ·
                      </span>
                    )}
                    {formState.selectedMascot && (
                      <span>
                        <span className="font-semibold text-[#1C0D38] midnight:text-white">
                          Mascot:
                        </span>{' '}
                        {formState.selectedMascot}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleClearSelectionContext}
                    disabled={isSubmitting}
                    className="text-xs font-semibold text-[#EA580C] underline-offset-4 hover:underline disabled:opacity-50 midnight:text-[#22D3EE]"
                  >
                    Clear
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot spam protection field */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="enquiry-website-check">
                    Leave this field empty
                  </label>
                  <input
                    id="enquiry-website-check"
                    name="_gotcha"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formState._gotcha}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                    >
                      Full Name <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      disabled={isSubmitting}
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className={inputBaseClass}
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                      >
                        {errors.name}
                      </p>
                    )}
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={providerErrors}
                      className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                    >
                      Phone Number <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      ref={phoneInputRef}
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      required
                      maxLength={24}
                      disabled={isSubmitting}
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="e.g., 9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className={inputBaseClass}
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                      >
                        {errors.phone}
                      </p>
                    )}
                    <ValidationError
                      prefix="Phone"
                      field="phone"
                      errors={providerErrors}
                      className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-event-type"
                      className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                    >
                      Event Type <span className="text-[#EA580C]">*</span>
                    </label>
                    <select
                      ref={eventTypeSelectRef}
                      id="enquiry-event-type"
                      name="eventType"
                      required
                      disabled={isSubmitting}
                      value={formState.eventType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.eventType)}
                      aria-describedby={
                        errors.eventType ? 'enquiry-event-type-error' : undefined
                      }
                      className={inputBaseClass}
                    >
                      <option value="">Select event type</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Other Celebration">Other Celebration</option>
                    </select>
                    {errors.eventType && (
                      <p
                        id="enquiry-event-type-error"
                        className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                      >
                        {errors.eventType}
                      </p>
                    )}
                    <ValidationError
                      prefix="Event Type"
                      field="eventType"
                      errors={providerErrors}
                      className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                    >
                      Event Date
                    </label>
                    <input
                      id="enquiry-date"
                      name="eventDate"
                      type="date"
                      disabled={isSubmitting}
                      value={formState.eventDate}
                      onChange={handleChange}
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                    >
                      Event Location
                    </label>
                    <input
                      id="enquiry-location"
                      name="eventLocation"
                      type="text"
                      maxLength={160}
                      disabled={isSubmitting}
                      value={formState.eventLocation}
                      onChange={handleChange}
                      placeholder="Venue or area"
                      className={inputBaseClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-mascot"
                      className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                    >
                      Preferred Mascot
                    </label>
                    <select
                      id="enquiry-mascot"
                      name="selectedMascot"
                      disabled={isSubmitting}
                      value={formState.selectedMascot}
                      onChange={handleChange}
                      className={inputBaseClass}
                    >
                      <option value="">Any / Decide later</option>
                      {MASCOT_GALLERY_SLOTS.map((mascot) => (
                        <option key={mascot.id} value={mascot.name}>
                          {mascot.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#1C0D38] midnight:text-white"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={3}
                    maxLength={2000}
                    disabled={isSubmitting}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Event timing or special requests"
                    className="mt-1.5 block w-full rounded-xl border border-[#240B4F]/18 bg-white px-4 py-3 text-sm text-[#1C0D38] placeholder:text-[#8E7FA6] transition-colors focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/20 disabled:cursor-not-allowed disabled:opacity-60 midnight:border-white/14 midnight:bg-[#0B0D14] midnight:text-white midnight:placeholder:text-[#64748B] midnight:focus:border-[#22D3EE] midnight:focus:ring-[#22D3EE]/20"
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={providerErrors}
                    className="mt-1.5 text-xs font-medium text-[#C2410C] midnight:text-[#FB923C]"
                  />
                </div>

                {/* Configuration Error When VITE_FORMSPREE_ENDPOINT Is Missing or Invalid */}
                {!isConfigured && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 rounded-2xl border border-[#B91C1C]/25 bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D] midnight:border-[#EF4444]/35 midnight:bg-[#2A1014] midnight:text-[#FECACA]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C] midnight:text-[#F87171]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Enquiry form is not configured
                      </p>
                      <p className="mt-1 leading-relaxed opacity-90">
                        Online submission is disabled because{' '}
                        <code className="rounded bg-black/10 px-1.5 py-0.5 text-xs font-semibold">
                          VITE_FORMSPREE_ENDPOINT
                        </code>{' '}
                        is missing or invalid. Please email{' '}
                        <a
                          href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                          className="font-semibold underline underline-offset-2"
                        >
                          {CONTACT_PLACEHOLDERS.businessEmail}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                {/* Submit & Retry Actions */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="submit"
                    disabled={!isConfigured || isSubmitting}
                    aria-disabled={!isConfigured || isSubmitting}
                    aria-busy={isSubmitting}
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#EA580C] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#240B4F] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto midnight:focus-visible:outline-[#22D3EE]"
                  >
                    {isSubmitting && (
                      <Loader2
                        className="h-4 w-4 motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                    )}
                    <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                  </button>

                  {isConfigured && hasSubmissionError && !isSubmitting && (
                    <button
                      type="button"
                      onClick={() => void submitEnquiry()}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#240B4F]/25 bg-white px-5 py-3 text-sm font-semibold text-[#1C0D38] transition-colors duration-150 hover:bg-[#F3EEFF] sm:w-auto midnight:border-white/20 midnight:bg-[#0B0D14] midnight:text-white midnight:hover:border-[#22D3EE]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>

                {/* Confirmed Success Banner */}
                {succeeded && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-2xl border border-[#15803D]/25 bg-[#F0FDF4] p-4 text-sm text-[#14532D] midnight:border-[#22C55E]/35 midnight:bg-[#0D2318] midnight:text-[#BBF7D0]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D] midnight:text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Enquiry sent successfully</p>
                      <p className="mt-1 leading-relaxed opacity-90">
                        Thank you! Your event enquiry has been delivered and our team will contact you soon.
                      </p>
                    </div>
                  </div>
                )}

                {/* Delivery Error Banner */}
                {isConfigured && hasSubmissionError && !isSubmitting && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 rounded-2xl border border-[#B91C1C]/25 bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D] midnight:border-[#EF4444]/35 midnight:bg-[#2A1014] midnight:text-[#FECACA]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C] midnight:text-[#F87171]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Enquiry could not be sent</p>
                      {clientError && (
                        <p className="mt-1 leading-relaxed opacity-90">
                          {clientError}
                        </p>
                      )}
                      <ValidationError
                        errors={providerErrors}
                        className="mt-1 leading-relaxed opacity-90"
                      />
                      <p className="mt-1.5 leading-relaxed opacity-90">
                        Your details are saved above—click Retry or email{' '}
                        <a
                          href={`mailto:${CONTACT_PLACEHOLDERS.businessEmail}`}
                          className="font-semibold underline underline-offset-2"
                        >
                          {CONTACT_PLACEHOLDERS.businessEmail}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
