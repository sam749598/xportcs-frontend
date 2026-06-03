"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { FileText, Send, CheckCircle } from "lucide-react";
import { rfq } from "@/lib/api";
import { useState } from "react";

const schema = z.object({
  name:           z.string().min(2),
  email:          z.string().email(),
  company:        z.string().optional(),
  country:        z.string().min(2, "Country required"),
  phone:          z.string().optional(),
  productName:    z.string().min(2, "Product name required"),
  quantity:       z.string().optional(),
  targetPrice:    z.string().optional(),
  deliveryPort:   z.string().optional(),
  additionalInfo: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

function InquiryForm() {
  const params = useSearchParams();
  const prefill = params.get("product") || "";
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { productName: prefill },
  });

  const onSubmit = async (data: FormData) => {
    try {
      await rfq.submit(data);
      setSubmitted(true);
    } catch {
      toast.error("Submission failed. Please try emailing us directly.");
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-green-500" strokeWidth={1.5} />
        </div>
        <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl font-semibold text-navy-900 mb-3">
          Inquiry Received!
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Thank you. We will review your requirements and respond with a detailed quotation within 1–2 business days. Check your email for a confirmation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[
          { name: "name" as const,    label: "Full Name *",         placeholder: "Your name",          type: "text" },
          { name: "email" as const,   label: "Email Address *",     placeholder: "you@company.com",    type: "email" },
          { name: "company" as const, label: "Company",             placeholder: "Your company",       type: "text" },
          { name: "country" as const, label: "Country *",           placeholder: "Your country",       type: "text" },
          { name: "phone" as const,   label: "Phone / WhatsApp",    placeholder: "+1 234 567 890",     type: "text" },
        ].map(({ name, label, placeholder, type }) => (
          <div key={name}>
            <label className="label">{label}</label>
            <input {...register(name)} type={type} className="input" placeholder={placeholder} />
            {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>}
          </div>
        ))}
      </div>

      {/* Product details section */}
      <div className="bg-gold-50 border border-gold-200 rounded-md p-5 space-y-5">
        <h3 className="text-sm font-semibold text-navy-800 uppercase tracking-wide" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Product Requirements
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="sm:col-span-2">
            <label className="label">Product Name / Type *</label>
            <input {...register("productName")} className="input" placeholder="e.g. Raw Jute, Cotton Fabric, Ceramic Tiles" />
            {errors.productName && <p className="text-red-500 text-xs mt-1">{errors.productName.message}</p>}
          </div>
          <div>
            <label className="label">Quantity / Volume</label>
            <input {...register("quantity")} className="input" placeholder="e.g. 500 kg, 2 containers" />
          </div>
          <div>
            <label className="label">Target Price (optional)</label>
            <input {...register("targetPrice")} className="input" placeholder="e.g. USD 2.50/kg" />
          </div>
          <div className="sm:col-span-2">
            <label className="label">Destination Port</label>
            <input {...register("deliveryPort")} className="input" placeholder="e.g. Port of Hamburg, Rotterdam" />
          </div>
        </div>
      </div>

      <div>
        <label className="label">Additional Requirements</label>
        <textarea {...register("additionalInfo")} className="textarea" rows={4} placeholder="Certifications needed, packaging preferences, quality standards, etc." />
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center text-sm">
        {isSubmitting ? "Submitting…" : <><Send className="w-4 h-4" /> Submit Inquiry</>}
      </button>
      <p className="text-xs text-center text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>
        We respond to all inquiries within 1–2 business days. No obligation.
      </p>
    </form>
  );
}

export default function InquiryPage() {
  return (
    <>
      <div className="pt-36 pb-16" style={{ background: "linear-gradient(135deg,#040810,#0e1638)" }}>
        <div className="container-site">
          <span className="label-section text-gold-400"><span className="h-px w-8 bg-gold-500 inline-block" />Source from Bangladesh</span>
          <h1 className="text-white mt-2" style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem,4vw,3.25rem)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Request a Quotation
          </h1>
          <p className="text-white/50 mt-3 max-w-md text-sm leading-relaxed" style={{ fontFamily: "var(--font-dm-sans)" }}>
            Fill in your requirements and we will prepare a detailed quotation within 1–2 business days.
          </p>
        </div>
      </div>

      <section className="section-padding bg-white">
        <div className="container-site max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-sm bg-gold-100 flex items-center justify-center">
              <FileText className="w-5 h-5 text-gold-600" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-semibold text-navy-900 text-sm" style={{ fontFamily: "var(--font-playfair)" }}>Inquiry Form</p>
              <p className="text-xs text-gray-400" style={{ fontFamily: "var(--font-dm-sans)" }}>All fields marked * are required</p>
            </div>
          </div>
          <Suspense fallback={<div className="animate-pulse h-96 bg-gray-100 rounded-lg" />}>
            <InquiryForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
