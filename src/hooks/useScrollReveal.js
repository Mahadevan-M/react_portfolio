import { useEffect } from "react";

function useScrollReveal() {

    useEffect(() => {

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }

        const elements = document.querySelectorAll(
            ".section, .projects-section"
        );

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.05
            }
        );

        elements.forEach((element) => {
            element.classList.add("reveal");
            observer.observe(element);
        });

        return () => {
            observer.disconnect();

            elements.forEach((element) => {
                element.classList.remove("reveal", "revealed");
            });
        };

    }, []);

}

export default useScrollReveal;