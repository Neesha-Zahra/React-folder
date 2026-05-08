import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.firstName && form.email && form.message) {
      setSubmitted(true);
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <div className="bg-gray-50 px-10 py-12">
      <h2 className="text-3xl font-bold mb-2">We'd Love to Hear From You</h2>
      <p className="text-gray-400 mb-8">Reach out and we'll respond within 24 hours.</p>

      {submitted ? (
        <div className="bg-green-100 text-green-700 p-6 rounded-2xl text-center text-lg font-semibold">
          ✅ Message sent successfully!
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-10">

          {/* Contact Info */}
          <div className="flex-1">
            <p className="font-bold text-lg mb-4">Contact Info</p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3"><span>📍</span><div><p className="text-xs text-gray-400">Address</p><p className="font-medium">Lahore, Pakistan</p></div></div>
              <div className="flex items-center gap-3"><span>📧</span><div><p className="text-xs text-gray-400">Email</p><p className="font-medium">hello@tecstem.com</p></div></div>
              <div className="flex items-center gap-3"><span>📞</span><div><p className="text-xs text-gray-400">Phone</p><p className="font-medium">+92 300 000 0000</p></div></div>
            </div>
          </div>

          {/* Form */}
          <div className="flex-2 bg-white p-8 rounded-2xl border border-gray-200 w-full max-w-lg">
            <div className="flex gap-4 mb-4">
              <input className="border border-gray-200 rounded-lg px-4 py-2 w-full" placeholder="First Name"
                onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
              <input className="border border-gray-200 rounded-lg px-4 py-2 w-full" placeholder="Last Name"
                onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
            </div>
            <input className="border border-gray-200 rounded-lg px-4 py-2 w-full mb-4" placeholder="Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea className="border border-gray-200 rounded-lg px-4 py-2 w-full mb-4 h-28" placeholder="Tell us how we can help..."
              onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button onClick={handleSubmit} className="bg-orange-400 hover:bg-blue-400 text-white px-6 py-3 rounded-lg w-full ">
              Send Message →
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Contact;