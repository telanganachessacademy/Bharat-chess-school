"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser"; // Make sure to run: npm install @emailjs/browser
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Globe,
  Loader2
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const inquiryTypes = [
    "General Information",
    "Course Enrollment",
    "Private Coaching",
    "Tournament Registration",
    "Partnership Inquiry",
    "Other",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // FIXED CREDENTIALS
    const SERVICE_ID = "service_277ip99"; 
    const TEMPLATE_ID = "template_s9g6lti";
    const PUBLIC_KEY = "TSfE8gYMWCMjb7G4h";

    // PROTECTING YOUR FIXED STRUCTURE:
    // Bundling site source and category into the message body
    const customizedMessage = `
SOURCE: Bharat Chess School
CATEGORY: ${formData.inquiryType}
------------------------------------------
MESSAGE:
${formData.message}
    `;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject || `Inquiry from ${formData.name}`,
      inquiry_type: formData.inquiryType,
      message: customizedMessage,
    };

    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      if (result.status === 200) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "", inquiryType: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Error sending message. Please check your internet or try again later.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* --- HERO HEADER --- */}
      <section className="bg-[#020617] pt-32 pb-24 relative overflow-hidden text-center">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

        <div className="container mx-auto px-4 relative z-10">
          <Badge className="mb-6 bg-blue-900/50 text-blue-300 border-blue-800 px-4 py-1.5 text-sm uppercase tracking-wider">
            24/7 Support
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight">
            Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Conversation</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Have questions about our curriculum, tournaments, or admissions? Our team of grandmasters and support staff is ready to help.
          </p>
        </div>
      </section>

      {/* --- MAIN SPLIT SECTION --- */}
      <section className="relative z-20 -mt-12 px-4 pb-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-0 shadow-2xl rounded-3xl overflow-hidden bg-white border border-slate-100">
            
            {/* LEFT COLUMN: Contact Info */}
            <div className="lg:col-span-5 bg-[#0f172a] p-8 md:p-16 text-white relative overflow-hidden flex flex-col justify-between">
              <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Contact Information</h3>
                <p className="text-slate-400 mb-10 text-sm">Fill out the form or reach us directly via these channels.</p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-blue-600/20 text-blue-400 shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Call Us</p>
                      <p className="text-lg font-semibold text-white">+91 9864646481</p>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Daily: 10 AM - 8 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-orange-600/20 text-orange-400 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Us</p>
                      <p className="text-lg font-semibold text-white break-all">bharatchessschool@gmail.com</p>
                      <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Always Available</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-purple-600/20 text-purple-400 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Visit HQ</p>
                      <p className="text-lg font-semibold text-white leading-tight">
                        Kothapet, Hyderabad<br/>
                        Telangana-500035
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-800 flex gap-4 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-orange-600 hover:text-white transition-all cursor-pointer">
                    <MessageSquare className="w-5 h-5" />
                  </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Form */}
            <div className="lg:col-span-7 p-8 md:p-16 bg-white">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">
                    We have received your inquiry. Our support staff will be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-700 font-bold uppercase text-[10px] tracking-widest">Full Name</Label>
                      <Input
                        id="name"
                        disabled={isSending}
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="bg-slate-50 border-slate-200 focus:border-blue-500 h-12 rounded-xl"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-700 font-bold uppercase text-[10px] tracking-widest">Email Address</Label>
                      <Input
                        type="email"
                        id="email"
                        disabled={isSending}
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="bg-slate-50 border-slate-200 focus:border-blue-500 h-12 rounded-xl"
                        placeholder="john@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-slate-700 font-bold uppercase text-[10px] tracking-widest">Phone Number</Label>
                      <Input
                        id="phone"
                        disabled={isSending}
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="bg-slate-50 border-slate-200 focus:border-blue-500 h-12 rounded-xl"
                        placeholder="+91"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-700 font-bold uppercase text-[10px] tracking-widest">Topic</Label>
                      <Select
                        disabled={isSending}
                        value={formData.inquiryType}
                        onValueChange={(value) => handleInputChange("inquiryType", value)}
                      >
                        <SelectTrigger className="bg-slate-50 border-slate-200 h-12 rounded-xl">
                          <SelectValue placeholder="Select Area" />
                        </SelectTrigger>
                        <SelectContent>
                          {inquiryTypes.map((type, i) => (
                            <SelectItem key={i} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-700 font-bold uppercase text-[10px] tracking-widest">Message</Label>
                    <Textarea
                      id="message"
                      disabled={isSending}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="bg-slate-50 border-slate-200 focus:border-blue-500 min-h-[140px] resize-none p-4 rounded-xl"
                      placeholder="How can we help your chess journey?"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest h-14 text-sm rounded-xl shadow-lg transition-all active:scale-95"
                  >
                    {isSending ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...</>
                    ) : (
                      <>Send Message <Send className="ml-2 w-4 h-4" /></>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- MAP SECTION --- */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-200 h-[450px] relative group">
            <iframe
              title="Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8902674607427!2d78.50310917499912!3d17.322055904365462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9992786f1711%3A0xc2a03126f2eff5c4!2s11-13-75%20Road%20No%202%2C%20Alkapuri%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500035!5e0!3m2!1sen!2sin!4v1694871600000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(100%)" }}
              allowFullScreen
              loading="lazy"
              className="group-hover:filter-none transition-all duration-700"
            ></iframe>
            
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-8 py-5 rounded-3xl shadow-2xl border border-white pointer-events-none">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Campus</p>
              <p className="text-2xl font-black text-slate-900 leading-none">Hyderabad</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
             <h2 className="text-3xl font-bold text-slate-900 mb-2">Common Questions</h2>
             <p className="text-slate-500 mb-12">Quick answers to help you make your move.</p>
          
          <div className="grid md:grid-cols-2 gap-6 text-left">
            {[
              { q: "What age groups do you accept?", a: "We welcome students from age 4 to adults. Our curriculum is adapted for different developmental stages." },
              { q: "Do you offer trial classes?", a: "Yes! We offer a complimentary assessment and demo class for all new students." },
              { q: "What are your class timings?", a: "We have batches running from 6 AM to 9 PM IST, catering to various time zones." },
              { q: "Do you provide online coaching?", a: "Absolutely. Our specialized online platform features interactive boards and live video analysis." },
            ].map((faq, i) => (
              <Card key={i} className="rounded-2xl shadow-sm border-slate-200">
                <CardContent className="p-6">
                  <h3 className="font-bold text-slate-900 mb-2 flex items-start leading-tight">
                    <span className="text-orange-500 mr-2">Q.</span> {faq.q}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed pl-6">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
