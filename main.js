
// ==========================================
// GSAP Animations & ScrollTriggers
// ==========================================
gsap.registerPlugin(ScrollTrigger);

// Hero Sequence on Load
const heroTimeline = gsap.timeline();
heroTimeline.fromTo('.glitch-text', 
    { opacity: 0, y: 50 }, 
    { opacity: 1, y: 0, duration: 1.5, ease: "power4.out" }
)
.fromTo('.subtitle', 
    { opacity: 0, y: 20 }, 
    { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 
    "-=1"
)
.fromTo('.typewriter-container', 
    { opacity: 0 }, 
    { opacity: 1, duration: 0.5 }, 
    "-=0.5"
)
.fromTo('.hero .cta-btn', 
    { opacity: 0, scale: 0.9 }, 
    { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" }, 
    "-=0.5"
);

// Recurring theme text hide/show
ScrollTrigger.create({
    trigger: ".hero",
    start: "bottom center",
    onEnter: () => gsap.to(".recurring-theme", { opacity: 1 }),
    onLeaveBack: () => gsap.to(".recurring-theme", { opacity: 0 })
});

// Problem Section Setup
const problemTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".problem",
        start: "top 60%",
        end: "center center",
        scrub: 1
    }
});

problemTl.fromTo(".problem .block-reveal", 
    { x: -50, opacity: 0 }, 
    { x: 0, opacity: 1, duration: 1 }
)
.fromTo(".highlight-line", 
    { opacity: 0, filter: "blur(10px)" }, 
    { opacity: 1, filter: "blur(0px)", duration: 1 }, 
    "+=0.5"
);

// How It Works - Horizontal Scroll
const howItWorksSection = document.querySelector('.horizontal-scroll-container');
const connectionLineActive = document.querySelector('.connection-line-active');

const horizTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".how-it-works",
        pin: true,
        scrub: 1,
        start: "center center",
        end: () => "+=" + howItWorksSection.scrollWidth
    }
});

horizTl.to(howItWorksSection, {
    x: () => -(howItWorksSection.scrollWidth - window.innerWidth + 100),
    ease: "none"
}, 0).to(connectionLineActive, {
    width: "100%",
    ease: "none"
}, 0);

// Impact Section Counters
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    ScrollTrigger.create({
        trigger: ".impact",
        start: "top 70%",
        once: true,
        onEnter: () => {
            gsap.to(counter, {
                innerHTML: counter.getAttribute('data-target'),
                duration: 3,
                snap: { innerHTML: 1 },
                ease: "power2.out"
            });
        }
    });
});

// Roadmap Progress Line
gsap.to(".progress-line", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: ".roadmap",
        start: "top center",
        end: "bottom center",
        scrub: true
    }
});

// Roadmap Items Reveal
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item, 
        { opacity: 0, y: 50 }, 
        { 
            opacity: 1, 
            y: 0, 
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
            }
        }
    );
});

// Use Cases Stagger Reveal
gsap.fromTo(".use-case-item", 
    { opacity: 0, y: 30 },
    {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.5)",
        scrollTrigger: {
            trigger: ".use-cases",
            start: "top 70%"
        }
    }
);

// Technology Cards Spin/Reveal
gsap.fromTo(".tech-grid .glass-card",
    { opacity: 0, scale: 0.8, rotateY: -30 },
    {
        opacity: 1, scale: 1, rotateY: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".technology",
            start: "top 60%"
        }
    }
);
