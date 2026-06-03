"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { contact } from "@/lib/api";

const schema = z.object({
  name:    z.string().min(2, "Name required"),
  email:   z.string().email("Valid email required"),
  company: z.string().optional(),
  country: z.string().optional(),
  phone:   z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Please write at least 10 characters"),
});
type FormData = z.infer<typeof schema>;

function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await contact.submit(data);
      toast.success("Message sent! We will reply within 24 hours.");
      reset();
    } catch {
      toast.error("Failed to send. Please try emailing us directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="label">Full Name *</label>
          <input {...register("name")} className="input" placeholder="Your name" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="label">Email Address *</label>
          <input {...register("email")} type="email" className="input" placeholder="you@company.com" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="label">Company</label>
          <input {...register("company")} className="input" placeholder="Your company" />
        </div>
        <div>
          <label className="label">Country</label>
          <input {...register("country")} className="input" placeholder="Your country" />
        </div>
        <div>
          <label className="label">Phone / WhatsApp</label>
          <input {...register("phone")} className="input" placeholder="+1 234 567 890" />
        </div>
        <div>
          <label className="label">Subject</label>
          <input {...register("subject")} className="input" placeholder="How can we help?" />
        </div>
      </div>
      <div>
        <label className="label">Message *</label>
        <textarea {...register("message")} className="textarea" rows={5} placeholder="Tell us what you need..." />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center">
        {isSubmitting ? "Sending…" : <><Send className="w-4 h-4" /> Send Message</>}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <div className="pt-36 pb-16" style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}>
        <div className="container-site">
          <span className="label-section text-gold-400"><span className="h-px w-8 bg-gold-500 inline-block" />Reach Out</span>
          <h1 className="text-white mt-2" style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,4vw,3.25rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Contact Us
          </h1>
          <p className="text-white/50 mt-3 max-w-md text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Send us a message and we will respond within 24 hours.
          </p>
        </div>
      </div>

      <section className="section-padding bg-white">
        <div className="container-site grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-xl font-semibold text-navy-900 mb-4">Get in Touch</h2>
              <p className="text-sm text-gray-500 leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
                Whether you have a product inquiry, want to learn more about our services, or just want to say hello — we would love to hear from you.
              </p>
            </div>
            {[
              { icon: MapPin, label: "Address", value: "Shibganj, Rajshahi, Bangladesh" },
              { icon: Mail,   label: "Email",   value: "info@xportcs.com", href: "mailto:info@xportcs.com" },
              { icon: Phone,  label: "WhatsApp",value: "+880 (WhatsApp preferred)", href: "tel:+880" },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-sm bg-gold-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-gold-600" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5" style={{ fontFamily: "var(--font-dm-sans)" }}>{label}</p>
                  {href ? (
                    <a href={href} className="text-sm text-navy-800 hover:text-gold-600 transition-colors" style={{ fontFamily: "var(--font-dm-sans)" }}>{value}</a>
                  ) : (
                    <p className="text-sm text-navy-800" style={{ fontFamily: "var(--font-dm-sans)" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-cream-50 rounded-lg p-8 border border-cream-200">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
