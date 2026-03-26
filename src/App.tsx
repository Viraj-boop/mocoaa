/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HeroSection } from "@/components/blocks/hero-section-5";
import { ZoomParallax } from "@/components/ui/zoom-parallax";
import Lenis from '@studio-freight/lenis';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Quote, CheckCircle2, Leaf, Flame, Beaker, Coffee, Heart } from 'lucide-react';
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";

const timelineData = [
  {
    id: 1,
    title: "Sourcing",
    date: "Step 1",
    content: "We source the finest, ethically grown cocoa beans directly from premium farms.",
    category: "Sourcing",
    icon: Leaf,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Roasting",
    date: "Step 2",
    content: "Beans are meticulously roasted to bring out their deep, rich, and complex flavor profiles.",
    category: "Roasting",
    icon: Flame,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 3,
    title: "Blending",
    date: "Step 3",
    content: "Our master blenders create signature mixes, ensuring the perfect balance of sweetness and intensity.",
    category: "Blending",
    icon: Beaker,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 75,
  },
  {
    id: 4,
    title: "Brewing",
    date: "Step 4",
    content: "Each beverage is crafted fresh to order, using our proprietary brewing techniques.",
    category: "Brewing",
    icon: Coffee,
    relatedIds: [3, 5],
    status: "pending" as const,
    energy: 50,
  },
  {
    id: 5,
    title: "Serving",
    date: "Step 5",
    content: "Served with love, ready to be enjoyed and shared with friends and family.",
    category: "Serving",
    icon: Heart,
    relatedIds: [4],
    status: "pending" as const,
    energy: 100,
  },
];

export default function App() {
	React.useEffect( () => {
        const lenis = new Lenis()
       
        function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)
    },[])

	const images = [
		{
			src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1280&auto=format&fit=crop',
			alt: 'Dark moody coffee',
		},
		{
			src: 'https://images.unsplash.com/photo-1615486171448-4fc1d1f06144?q=80&w=1280&auto=format&fit=crop',
			alt: 'Pouring chocolate',
		},
		{
			src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop',
			alt: 'Cold coffee dark',
		},
		{
			src: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1280&auto=format&fit=crop',
			alt: 'Coffee beans dark',
		},
		{
			src: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=800&auto=format&fit=crop',
			alt: 'Hot chocolate',
		},
		{
			src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1280&auto=format&fit=crop',
			alt: 'Latte art dark',
		},
		{
			src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1280&auto=format&fit=crop',
			alt: 'Cafe interior dark',
		},
	];

	return (
		<div className="min-h-screen w-full bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
            <HeroSection />

            <div id="about" className="relative w-full overflow-hidden bg-background py-20">
                <div className="text-center mb-10 relative z-20">
                    <h2 className="text-5xl md:text-6xl font-serif font-medium mb-6">The MOCOA Process</h2>
                    <p className="text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto">Discover the meticulous journey of our cocoa, from bean to your cup.</p>
                </div>
                <div className="relative z-10 -mt-20">
                    <RadialOrbitalTimeline timelineData={timelineData} />
                </div>
            </div>

            <div className="py-32 bg-secondary/30 border-y border-secondary/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-primary)_0%,transparent_20%)] opacity-10"></div>
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="max-w-7xl mx-auto px-6 md:px-12 relative z-10"
                >
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div>
                            <h2 className="text-5xl md:text-6xl font-serif font-medium mb-6">The Journey</h2>
                            <p className="text-xl text-muted-foreground font-light tracking-wide max-w-xl">How every MOCOA moment comes together, from bean to cup.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                        <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
                        {[
                            { step: "01", title: "Choose Your Craving", desc: "From Cold Coco to Iced Tea, pick what speaks to you." },
                            { step: "02", title: "Crafted Fresh", desc: "We prepare your drink right when you order it." },
                            { step: "03", title: "Signature Indulgence", desc: "Adding our special touch that makes it uniquely MOCOA." },
                            { step: "04", title: "Sip & Connect", desc: "Enjoy your beverage and make memories." }
                        ].map((item, i) => (
                            <motion.div 
                                key={i} 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className="relative text-center pt-8"
                            >
                                <div className="w-8 h-8 mx-auto bg-primary rounded-full absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_rgba(220,38,38,0.4)]"></div>
                                <div className="text-6xl font-serif font-black text-secondary-foreground/10 mb-6">{item.step}</div>
                                <h3 className="text-xl font-serif font-medium mb-3 text-primary">{item.title}</h3>
                                <p className="text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Bestsellers Section */}
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="py-32 px-6 max-w-7xl mx-auto" id="bestsellers"
            >
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div>
                        <h2 className="text-5xl md:text-6xl font-serif font-medium mb-6">Curated Favorites</h2>
                        <p className="text-xl text-muted-foreground font-light tracking-wide max-w-xl">The drinks that put us on the map. Taste the perfection that everyone is talking about.</p>
                    </div>
                    <Button variant="outline" className="rounded-full border-secondary text-foreground hover:bg-secondary">
                        View Full Menu <ArrowRight className="ml-2 size-4" />
                    </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { name: "Signature Cold Coco", desc: "Our legendary thick, rich, and perfectly chilled cocoa blend.", price: "₹120", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop", tags: ["Bestseller", "Signature"] },
                        { name: "Classic Iced Latte", desc: "Smooth espresso poured over ice and milk for a refreshing kick.", price: "₹150", image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=800&auto=format&fit=crop", tags: ["Refreshing"] },
                        { name: "Hazelnut Frappe", desc: "A creamy, nutty delight topped with whipped cream and chocolate drizzle.", price: "₹180", image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?q=80&w=800&auto=format&fit=crop", tags: ["Indulgent"] }
                    ].map((product, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className="group flex flex-col rounded-[2rem] bg-secondary/10 border border-secondary/30 overflow-hidden hover:border-primary/50 transition-all duration-500"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute top-4 left-4 z-20 flex gap-2">
                                    {product.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-background/80 backdrop-blur-md text-foreground rounded-full border border-secondary/50">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-serif font-medium">{product.name}</h3>
                                    <span className="text-xl font-medium text-primary">{product.price}</span>
                                </div>
                                <p className="text-muted-foreground font-light leading-relaxed mb-8 flex-grow">{product.desc}</p>
                                <Button asChild className="w-full rounded-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                                    <a href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi, I would like to order the ${product.name}.`)}`} target="_blank" rel="noopener noreferrer">
                                        Order Now
                                    </a>
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Testimonials Section */}
            <div className="py-32 bg-secondary/20 border-y border-secondary/50 relative overflow-hidden">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="max-w-7xl mx-auto px-6 md:px-12 relative z-10"
                >
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-6xl font-serif font-medium mb-6">Word on the Street</h2>
                        <p className="text-xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto">Don't just take our word for it. Here's what the community has to say.</p>
                    </div>
                    <StaggerTestimonials />
                </motion.div>
            </div>

            <div className="relative flex h-[50vh] items-center justify-center overflow-hidden" id="gallery">
				<div
					aria-hidden="true"
					className={cn(
						'pointer-events-none absolute top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full',
						'bg-[radial-gradient(ellipse_at_center,var(--color-primary)_0%,transparent_50%)]',
						'opacity-10 blur-[50px]',
					)}
				/>
				<h2 className="text-center text-5xl md:text-7xl font-serif font-medium relative z-10">
					Our Signature <span className="italic text-primary">Indulgence</span>
				</h2>
			</div>
			<ZoomParallax images={images} />
			
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="py-32 px-6 max-w-7xl mx-auto" id="locations"
            >
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-6xl font-serif font-medium mb-6">Visit Your Nearest MOCOA</h2>
                    <p className="text-xl text-muted-foreground font-light tracking-wide">Loved by Our Community across Nagpur</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
                    {[
                        { name: "Dharampeth", address: "Abhogi Apartments, Mata Mandir Rd, near Gayatri bhojanalay, Dharampeth, Nagpur, Maharashtra 440010", link: "https://www.google.com/maps?sca_esv=db2351f46a6aa745&sxsrf=ANbL-n4LC_xQy6pqUDPYBfvhj36aGu_WEQ:1772136375057&biw=1440&bih=778&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KbsVGtKmwdQ7MacTk-5preAd&daddr=Mocoa,+Abhogi+Apartments,+Mata+Mandir+Rd,+near+Gayatri+bhojanalay,+Dharampeth,+Nagpur,+Maharashtra+440010" },
                        { name: "Sadar", address: "Liberty square, Mount Rd, beside Liberty family restaurant, Liberty Chowk, Sadar, Nagpur, Maharashtra 440001", link: "http://google.com/maps?sca_esv=3058830500fed2cb&biw=1440&bih=778&uact=5&gs_lp=Egxnd3Mtd2l6LXNlcnAiFW1vY29hIGJldmVyYWdlcyBTYWRhcjIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeMgYQABgWGB4yAhAmMggQABiABBiiBDIFEAAY7wUyCBAAGIAEGKIEMgUQABjvBUjuDFDaA1jvCXABeAGQAQCYAaQBoAGUB6oBAzAuNrgBA8gBAPgBAZgCB6ACxgfCAgoQABiwAxjWBBhHwgIFEAAYgATCAgsQLhiABBjHARivAcICCxAAGIAEGIYDGIoFmAMAiAYBkAYHkgcDMS42oAfHLLIHAzAuNrgHuwfCBwUyLTYuMcgHI4AIAA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=Ka0af79DwdQ7MWwI8om8fXy8&daddr=Mocoa,+Liberty+square,+Mount+Rd,+beside+Liberty+family+restaurant,+Liberty+Chowk,+Sadar,+Nagpur,+Maharashtra+440001" }
                    ].map((loc, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className="group p-10 rounded-[2.5rem] bg-secondary/20 border border-secondary/50 hover:border-primary/50 transition-all duration-500 text-left flex flex-col h-full relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform duration-500 group-hover:scale-110"></div>
                            <h3 className="text-3xl font-serif font-medium mb-4 text-foreground relative z-10">{loc.name}</h3>
                            <p className="text-muted-foreground mb-10 flex-grow font-light leading-relaxed relative z-10">{loc.address}</p>
                            <Button asChild variant="default" className="w-full rounded-full h-14 bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-base font-medium relative z-10">
                                <a href={loc.link} target="_blank" rel="noreferrer">
                                    Get Directions <ArrowRight className="ml-2 size-4" />
                                </a>
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <footer className="py-20 border-t border-secondary/50 bg-background">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="md:col-span-2">
                            <h2 className="text-4xl font-serif font-bold tracking-widest text-foreground mb-6">
                                MOCOA<span className="text-primary">.</span>
                            </h2>
                            <p className="text-muted-foreground font-light max-w-md mb-8 leading-relaxed">
                                Nagpur's premium destination for cocoa and coffee lovers. Crafted with passion, served with elegance.
                            </p>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CheckCircle2 className="size-4 text-primary" /> 100% Premium Cocoa
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CheckCircle2 className="size-4 text-primary" /> Crafted Fresh
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium mb-6 text-foreground">Explore</h4>
                            <ul className="space-y-4 text-muted-foreground font-light">
                                <li><a href="#bestsellers" className="hover:text-primary transition-colors">Our Menu</a></li>
                                <li><a href="#about" className="hover:text-primary transition-colors">Our Story</a></li>
                                <li><a href="#locations" className="hover:text-primary transition-colors">Locations</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium mb-6 text-foreground">Connect</h4>
                            <ul className="space-y-4 text-muted-foreground font-light">
                                <li><a href="https://www.instagram.com/mocoabeverages" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Instagram</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Franchise Enquiry</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-secondary/50 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-muted-foreground/60 font-light">&copy; {new Date().getFullYear()} MOCOA Beverages. All rights reserved.</p>
                        <div className="flex gap-6 text-sm text-muted-foreground/60 font-light">
                            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
		</div>
	);
}
