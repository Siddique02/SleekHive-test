"use client";
import { useEffect, useState } from "react";

export default function Features() {
    const [features, setFeatures] = useState([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        fetch("https://public-api.wordpress.com/rest/v1.1/sites/novatechdemo3.wordpress.com/posts?category=features")
            .then((res) => res.json())
            .then((data) => {
                setFeatures(data.posts || []);
            })
            .catch((err) => console.error("Fetch error:", err));
    }, []);

    if (!mounted) return null;

    return (
        <section className="py-20 px-6">
            <h2 className="text-3xl text-center font-bold mb-10 text-white">
                Features
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
                {features.map((f) => (
                    <div key={f.ID} className="bg-white text-black p-6 rounded-lg">
                        <h3
                            className="font-semibold mb-2"
                            dangerouslySetInnerHTML={{ __html: f.title }}
                        />
                        <div
                            className="text-sm"
                            dangerouslySetInnerHTML={{ __html: f.excerpt }}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}