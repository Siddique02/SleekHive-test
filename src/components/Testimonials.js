export default function Testimonials() {
    const testimonials = [
        { name: "Ali", text: "Amazing automation tool!" },
        { name: "Sara", text: "Saved us hours every week." }
    ];

    return (
        <section className="py-20 px-6 bg-white text-black text-center">
            <h2 className="text-3xl font-bold mb-10">Testimonials</h2>
            <div className="grid md:grid-cols-2 gap-6">
                {testimonials.map((t, i) => (
                    <div key={i} className="p-6 border rounded-lg">
                        <p>"{t.text}"</p>
                        <h4 className="mt-4 font-semibold">{t.name}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
}