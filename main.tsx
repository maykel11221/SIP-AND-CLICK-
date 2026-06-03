@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&family=Fira+Code:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", "Plus Jakarta Sans", sans-serif;
  --font-display: "Playfair Display", serif;
  --font-serif: "Playfair Display", serif;
  --font-mono: "Fira Code", monospace;

  --color-espresso: #2C1E1B;
  --color-espresso-medium: #3E2F2C;
  --color-espresso-light: #4A3A36;
  --color-cream-light: #F5F2ED;
  --color-cream-medium: #EBE7E0;
  --color-cream-dark: #DFD9CE;
  --color-caramel-light: #D5A67B;
  --color-caramel: #C68E5A;
  --color-forest: #3D4D3D;
  --color-forest-medium: #4A5C4A;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 96px;
}

body {
  margin: 0;
}

button,
a,
input,
select,
textarea {
  -webkit-tap-highlight-color: transparent;
}

@layer utilities {
  .clip-path-slant {
    clip-path: polygon(0 0, 100% 0, 100% 90%, 0 100%);
  }
}

@keyframes steam {
  0% {
    transform: translateY(0) scaleX(0.8) skewX(2deg);
    opacity: 0;
  }
  15% {
    opacity: 0.45;
  }
  50% {
    transform: translateY(-8px) scaleX(1.3) skewX(-4deg);
    opacity: 0.25;
    filter: blur(2px);
  }
  100% {
    transform: translateY(-20px) scaleX(0.7) skewX(5deg);
    opacity: 0;
    filter: blur(4px);
  }
}

@keyframes slow-pan {
  0%, 100% {
    transform: scale(1.03) translate(0px, 0px);
  }
  50% {
    transform: scale(1.08) translate(-6px, -4px);
  }
}

@keyframes card-glow {
  0%, 100% {
    box-shadow: 0 10px 30px -10px rgba(44, 30, 27, 0.1), 0 0 10px rgba(198, 142, 90, 0.05);
  }
  50% {
    box-shadow: 0 10px 30px -10px rgba(44, 30, 27, 0.13), 0 0 20px rgba(198, 142, 90, 0.2);
  }
}

.animate-steam-1 {
  animation: steam 4s ease-in-out infinite;
}

.animate-steam-2 {
  animation: steam 4s ease-in-out infinite;
  animation-delay: 1.3s;
}

.animate-steam-3 {
  animation: steam 5s ease-in-out infinite;
  animation-delay: 2.6s;
}

.animate-slow-pan {
  animation: slow-pan 24s ease-in-out infinite;
}

.animate-card-glow {
  animation: card-glow 6s ease-in-out infinite;
}

/* Glassmorphism Classes configured for Bento Theme */
.glass {
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.glass-panel {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.glass-panel-light {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(44, 30, 27, 0.06);
}

.glass-pill {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.card-shadow {
  box-shadow: 0 10px 30px -10px rgba(44, 30, 27, 0.1);
}

.inner-glow {
  box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.15);
}

.text-stroke {
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.4);
}

/* Custom scrollbar matching the Bento styling aesthetics */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #F5F2ED;
}

::-webkit-scrollbar-thumb {
  background: #DFD9CE;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #C68E5A;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
