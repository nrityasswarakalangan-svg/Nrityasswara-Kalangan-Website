import React from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";


export default function BharatanatyamLanding() {
const [open, setOpen] = React.useState(false);


return (
<div className="font-sans text-gray-800">
{/* NAV */}
<header className="fixed w-full z-40 bg-transparent">
<div className="max-w-6xl mx-auto flex items-center justify-between p-6">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shadow-lg backdrop-blur">
<img src="/logo.png" alt="logo" className="w-10 h-10 object-cover rounded-full" />
</div>
<div className="hidden md:block">
<h1 className="text-white font-semibold text-xl tracking-wide">Nritya Kalpa</h1>
<p className="text-xs text-white/80">Classical Bharatanatyam Conservatory</p>
</div>
</div>
<nav className="hidden md:flex gap-10 items-center text-white/90">
<a href="#about">About</a>
<a href="#classes">Classes</a>
<a href="#performances">Performances</a>
<a href="#gallery">Gallery</a>
<a href="#contact">Contact</a>
<a href="#enroll" className="bg-white text-gray-900 px-4 py-2 rounded-md shadow-md">Enroll</a>
</nav>
<button className="md:hidden text-white" onClick={() => setOpen(!open)}>
{open ? <X /> : <Menu />}
</button>
</div>
</header>


{/* HERO */}
<section className="relative h-screen flex items-center">
<div className="absolute inset-0">
<img src="/hero-bharatnatyam.jpg" className="w-full h-full object-cover brightness-75" />
</div>
</section>


<div className="p-20 text-center text-gray-700">
<h2 className="text-4xl font-bold">Your Bharatanatyam Site Is Ready</h2>
<p className="mt-4 text-lg">Replace images and text to customize fully.</p>
</div>
</div>
);
}