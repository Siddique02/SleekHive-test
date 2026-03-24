"use client";
import { motion } from "framer-motion";

export default function Hero() {
    const fadeInUp = {
        initial: {
            opacity: 0,
            y: 150,
            scale: 0.9
        },
        animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
            <motion.h1
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                className="text-4xl md:text-6xl font-bold mb-6">
                Automate Your Business with AI
            </motion.h1>
            <motion.p
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                className="text-lg text-gray-300 max-w-2xl mb-6">
                NovaTech Solutions helps SMEs streamline workflows with powerful no-code automation.
            </motion.p>
            <motion.button
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                className="bg-[#00D4FF] text-black px-6 py-3 rounded-lg font-semibold hover:opacity-80 cursor-pointer">
                Get Started
            </motion.button>
        </section>
    );
}