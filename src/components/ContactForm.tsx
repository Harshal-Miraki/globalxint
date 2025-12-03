import { Send, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const submitBtn = document.querySelector("button[type='submit']") as HTMLButtonElement;
  const originalText = submitBtn.textContent;

  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  // Build FormData for Web3Forms
  const formDataToSend = new FormData();
  // formDataToSend.append("access_key", "xyz-fa79-4ab8-bf5c-1d9dbc86cbb2");
  formDataToSend.append("name", formData.name);
  formDataToSend.append("email", formData.email);
  formDataToSend.append("phone", formData.phone);
  formDataToSend.append("company", formData.company);
  formDataToSend.append("service", formData.service);
  formDataToSend.append("message", formData.message);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formDataToSend,
    });

    const result = await response.json();

    if (response.ok) {
      alert("Success! Your message has been sent.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });
    } else {
      alert("Error: " + result.message);
    }
  } catch (error) {
    alert("Something went wrong. Please try again.");
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
};


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-slate-900">Request a Quote</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get in touch with us for a customized logistics solution. We're here to help with all your shipping needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <h3 className="text-xl mb-6 text-slate-900">Contact Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0066b2] to-[#7cb342] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Phone</p>
                    <a href="tel:+1234567890" className="text-slate-900 hover:text-[#0066b2]">
                      +91 8291886819

                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0066b2] to-[#7cb342] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Email</p>
                    <a href="mailto:info@logistics.com" className="text-slate-900 hover:text-[#0066b2]">
                     services@globexint.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0066b2] to-[#7cb342] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm mb-1">Address</p>
                    <p className="text-slate-900">
                       Shop no 19 Om Rachna, behind Kshir Sagar Hotel,
                       Sector 17, Vashi, Navi Mumbai 400703
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0066b2] to-[#7cb342] text-white p-6 rounded-lg">
              <h4 className="mb-2">Business Hours</h4>
              <p className="text-blue-50 text-sm">
                Monday - Friday: 8:00 AM - 6:00 PM<br />
                Saturday: 9:00 AM - 2:00 PM<br />
                Sunday: Closed<br />
                <span className="text-white mt-2 inline-block">24/7 Emergency Support Available</span>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-slate-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      focusedField === "name" ? "border-blue-500" : "border-slate-300"
                    }`}
                    placeholder="Name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-slate-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      focusedField === "email" ? "border-blue-500" : "border-slate-300"
                    }`}
                    placeholder="example@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-slate-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      focusedField === "phone" ? "border-blue-500" : "border-slate-300"
                    }`}
                    placeholder="+91 12345 67890"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-slate-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("company")}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      focusedField === "company" ? "border-blue-500" : "border-slate-300"
                    }`}
                    placeholder="Your Company (Optional)"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-slate-700 mb-2">
                  Service Needed <span className="text-red-500">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("service")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    focusedField === "service" ? "border-blue-500" : "border-slate-300"
                  }`}
                >
                  <option value="">Select a service</option>
                  <option value="shipping-agency">Shipping Agency & Freight Forwarding</option>
                  <option value="port-clearance">Port Clearance & Coordination</option>
                  <option value="cargo-handling">Cargo Handling & Warehousing</option>
                  <option value="inland-transport">Inland Transport Solutions</option>
                  <option value="customized">Customized Solutions</option>
                  <option value="international">International Air & Sea Freight</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-slate-700 mb-2">
                  Message / Details <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  required
                  rows={6}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${
                    focusedField === "message" ? "border-blue-500" : "border-slate-300"
                  }`}
                  placeholder="Please provide details about your shipping requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full  bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg inline-flex items-center justify-center gap-2 transition-all transform hover:scale-105"
              >
                Submit Request
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}