"use client";
import { useEffect, useState } from "react";

export default function Pricing() {
    const [plans, setPlans] = useState([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        fetch("https://public-api.wordpress.com/rest/v1.1/sites/novatechdemo3.wordpress.com/posts?category=pricings")
            .then((res) => res.json())
            .then((data) => {
                const sortedPlans = (data.posts || []).reverse();
                setPlans(sortedPlans);
            })
            .catch((err) => console.error("Pricing fetch error:", err));
    }, []);

    if (!mounted) return null;

    return (
        <section className="py-20 px-6 text-center">
            <h2 className="text-3xl font-bold mb-10 text-white">Pricing</h2>
            <div className="grid md:grid-cols-3 gap-6">
                {plans.map((plan, index) => (
                    <div
                        key={plan.ID}
                        className={`${index === 1 ? "bg-[#00D4FF]" : "bg-white"
                            } text-black p-6 rounded-lg shadow-lg`}
                    >
                        <h3
                            className="text-2xl font-bold mb-2"
                            dangerouslySetInnerHTML={{ __html: plan.title }}
                        />
                        <div
                            className="text-lg font-semibold"
                            dangerouslySetInnerHTML={{ __html: plan.excerpt }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}