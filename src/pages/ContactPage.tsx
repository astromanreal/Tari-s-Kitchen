import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SatelliteMap } from '../components/SatelliteMap';
import { getWhatsAppUrl, RESTAURANT } from '../data/restaurantData';

interface FormState {
  name: string;
  phone: string;
  guests: string;
  dateTime: string;
  inquiryType: 'Table Reservation' | 'Group / Event Booking' | 'Takeaway Inquiry' | 'General Question';
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  guests: '2',
  dateTime: '',
  inquiryType: 'Table Reservation',
  notes: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name so we can note your reservation.');
      return;
    }
    if (trimmedPhone.length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }

    setError('');
    setSubmitted({ ...form, name: trimmedName, phone: trimmedPhone });
  };

  const buildWhatsAppSummary = (data: FormState) => {
    const lines = [
      `Hello ${RESTAURANT.name},`,
      `Request: ${data.inquiryType}`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Guests: ${data.guests}`,
      data.dateTime ? `Preferred Date/Time: ${data.dateTime}` : '',
      data.notes ? `Notes: ${data.notes}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  return (
    <div className="space-y-14 pb-16">
      {/* Header & Contact Details + Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-12">
        <header className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
            Contact &amp; Location
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal dark:text-cream leading-tight">
            Reserve a table or find us in Goa
          </h1>
          <p className="text-sm sm:text-base text-charcoal-muted dark:text-sand-muted leading-relaxed">
            Call, message on WhatsApp, send a reservation request below, or navigate directly to
            our exact satellite pin at{' '}
            <span className="tabular-nums font-medium text-charcoal dark:text-cream">
              {RESTAURANT.coordinates.label}
            </span>
            .
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Address, Hours & Direct Actions */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-sand dark:border-espresso-border bg-parchment/55 dark:bg-espresso-surface p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-terracotta dark:text-gold-light shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold text-charcoal dark:text-cream">
                      Address (Editable Placeholder)
                    </h2>
                    <p className="text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
                      {RESTAURANT.addressLine1}
                      <br />
                      {RESTAURANT.addressLine2}
                    </p>
                    <p className="text-xs tabular-nums text-charcoal-muted dark:text-sand-muted">
                      GPS: {RESTAURANT.coordinates.label}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-sand/80 dark:border-espresso-border/80">
                  <Phone className="w-5 h-5 text-terracotta dark:text-gold-light shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold text-charcoal dark:text-cream">
                      Phone &amp; WhatsApp
                    </h2>
                    <a
                      href={RESTAURANT.phoneHref}
                      className="block text-sm text-terracotta dark:text-gold-light font-medium hover:underline tabular-nums"
                    >
                      {RESTAURANT.phoneDisplay}
                    </a>
                    <p className="flex items-center gap-1.5 text-xs text-charcoal-muted dark:text-sand-muted">
                      <Mail className="w-3.5 h-3.5" />
                      <span>{RESTAURANT.emailDisplay}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-sand/80 dark:border-espresso-border/80">
                  <Clock className="w-5 h-5 text-terracotta dark:text-gold-light shrink-0 mt-0.5" />
                  <div className="space-y-2 w-full">
                    <h2 className="text-sm font-semibold text-charcoal dark:text-cream">
                      Opening Hours (Editable)
                    </h2>
                    <dl className="space-y-1.5 text-xs sm:text-sm">
                      {RESTAURANT.hoursDetail.map((row) => (
                        <div
                          key={row.days}
                          className="flex flex-col sm:flex-row sm:justify-between gap-0.5"
                        >
                          <dt className="font-medium text-charcoal dark:text-cream">{row.days}</dt>
                          <dd className="text-charcoal-muted dark:text-sand-muted tabular-nums">
                            {row.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <a
                  href={RESTAURANT.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold transition-colors"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={RESTAURANT.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4 text-terracotta dark:text-gold-light" />
                    <span>Call</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-terracotta dark:text-gold-light" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Reservation & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-sand dark:border-espresso-border bg-white/85 dark:bg-espresso-surface p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-terracotta/12 dark:bg-gold-light/15 text-terracotta dark:text-gold-light">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal dark:text-cream">
                      Request ready for confirmation
                    </h2>
                    <p className="text-sm text-charcoal-muted dark:text-sand-muted leading-relaxed">
                      Thank you, <strong className="text-charcoal dark:text-cream">{submitted.name}</strong>.
                      Your {submitted.inquiryType.toLowerCase()} for{' '}
                      <strong className="text-charcoal dark:text-cream tabular-nums">
                        {submitted.guests} guest{submitted.guests === '1' ? '' : 's'}
                      </strong>{' '}
                      has been prepared. Because this is a static website without a live booking
                      server, please tap below to send it straight to our WhatsApp or call us to
                      lock in your table.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={getWhatsAppUrl(buildWhatsAppSummary(submitted))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Details via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso text-charcoal dark:text-cream hover:border-terracotta dark:hover:border-gold-light text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>Send Another Request</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal dark:text-cream">
                      Table Reservation &amp; Inquiry
                    </h2>
                    <p className="text-sm text-charcoal-muted dark:text-sand-muted">
                      Fill out your preferred dining time and party size.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-terracotta/40 bg-terracotta/10 dark:bg-terracotta/20 px-4 py-3 text-sm text-terracotta dark:text-cream"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="res-name"
                        className="block text-sm font-medium text-charcoal dark:text-cream"
                      >
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-3.5 py-2.5 text-sm text-charcoal dark:text-cream placeholder:text-charcoal-muted/60 dark:placeholder:text-sand-muted/60 focus:border-terracotta dark:focus:border-gold-light outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="res-phone"
                        className="block text-sm font-medium text-charcoal dark:text-cream"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-3.5 py-2.5 text-sm text-charcoal dark:text-cream placeholder:text-charcoal-muted/60 dark:placeholder:text-sand-muted/60 focus:border-terracotta dark:focus:border-gold-light outline-none transition-colors tabular-nums"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="res-type"
                        className="block text-sm font-medium text-charcoal dark:text-cream"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="res-type"
                        value={form.inquiryType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            inquiryType: e.target.value as FormState['inquiryType'],
                          })
                        }
                        className="w-full rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-3.5 py-2.5 text-sm text-charcoal dark:text-cream focus:border-terracotta dark:focus:border-gold-light outline-none transition-colors"
                      >
                        <option value="Table Reservation">Table Reservation</option>
                        <option value="Group / Event Booking">Group / Event Booking</option>
                        <option value="Takeaway Inquiry">Takeaway Inquiry</option>
                        <option value="General Question">General Question</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="res-guests"
                        className="block text-sm font-medium text-charcoal dark:text-cream"
                      >
                        Guests
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-3.5 py-2.5 text-sm text-charcoal dark:text-cream focus:border-terracotta dark:focus:border-gold-light outline-none transition-colors tabular-nums"
                      >
                        {['1', '2', '3', '4', '5', '6', '8', '10+'].map((count) => (
                          <option key={count} value={count}>
                            {count} {count === '1' ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-datetime"
                      className="block text-sm font-medium text-charcoal dark:text-cream"
                    >
                      Preferred Date &amp; Time
                    </label>
                    <input
                      id="res-datetime"
                      type="datetime-local"
                      value={form.dateTime}
                      onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                      className="w-full rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-3.5 py-2.5 text-sm text-charcoal dark:text-cream focus:border-terracotta dark:focus:border-gold-light outline-none transition-colors tabular-nums"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="res-notes"
                      className="block text-sm font-medium text-charcoal dark:text-cream"
                    >
                      Special Requests or Dishes
                    </label>
                    <textarea
                      id="res-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Spice preferences, high chair, celebration cake, or fresh seafood inquiry..."
                      className="w-full rounded-lg border border-sand dark:border-espresso-border bg-cream dark:bg-espresso px-3.5 py-2.5 text-sm text-charcoal dark:text-cream placeholder:text-charcoal-muted/60 dark:placeholder:text-sand-muted/60 focus:border-terracotta dark:focus:border-gold-light outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-terracotta hover:bg-terracotta-hover text-cream text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Confirm Reservation Request</span>
                    </button>
                    <p className="text-xs text-charcoal-muted dark:text-sand-muted">
                      Generates an instant WhatsApp summary on submit.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Extra Zoomed-In Satellite View Google Map */}
      <section className="w-full space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-terracotta dark:text-gold-light">
              Satellite Location
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal dark:text-cream">
              Exact rooftop view ({RESTAURANT.coordinates.label})
            </h2>
          </div>
          <a
            href={RESTAURANT.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta dark:text-gold-light hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open Turn-by-Turn Directions</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <SatelliteMap
          heightClass="h-[380px] sm:h-[460px]"
          showBar={false}
          className="rounded-none border-x-0"
        />
      </section>
    </div>
  );
}
