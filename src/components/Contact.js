"use client";
import { useState } from "react";

export default function Contact() {
    const [status, setStatus] = useState(""); // To show success/error messages

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);

        // Logic for handling the data goes here
        console.log("Static Form Data:", data);
        setStatus("Sending...");

        // Simulate a delay
        setTimeout(() => {
            setStatus("Message sent successfully!");
            e.target.reset();
        }, 1500);
    };

    return (
        <section className="py-20 px-6 bg-[#081c33] text-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
                <p className="text-gray-400 mb-10">123 Innovation Street, Dubai, UAE</p>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
                >
                    {/* Name Field */}
                    <div className="flex flex-col">
                        <label className="mb-2 text-sm font-semibold text-gray-300">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            required
                            className="p-3 rounded-lg bg-[#0d2a4a] border border-gray-700 focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] outline-none transition-all"
                        />
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col">
                        <label className="mb-2 text-sm font-semibold text-gray-300">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="john@example.com"
                            required
                            className="p-3 rounded-lg bg-[#0d2a4a] border border-gray-700 focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] outline-none transition-all"
                        />
                    </div>

                    {/* Message Field (Full Width) */}
                    <div className="flex flex-col md:col-span-2">
                        <label className="mb-2 text-sm font-semibold text-gray-300">Your Message</label>
                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Tell us about your project..."
                            required
                            className="p-3 rounded-lg bg-[#0d2a4a] border border-gray-700 focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF] outline-none transition-all resize-none"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            className="w-full md:w-max bg-[#00D4FF] hover:bg-[#00b8e6] text-black font-bold px-10 py-3 rounded-lg transition-colors duration-300"
                        >
                            Send Message
                        </button>

                        {status && (
                            <p className="mt-4 text-[#00D4FF] font-medium animate-pulse">
                                {status}
                            </p>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
}