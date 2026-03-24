export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Automate Your Business with AI
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mb-6">
                NovaTech Solutions helps SMEs streamline workflows with powerful no-code automation.
            </p>
            <button className="bg-[#00D4FF] text-black px-6 py-3 rounded-lg font-semibold hover:opacity-80 cursor-pointer">
                Get Started
            </button>
        </section>
    );
}