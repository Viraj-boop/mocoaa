'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronRight, MapPin, Star } from 'lucide-react'
import { useScroll, motion } from 'framer-motion'

export function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="overflow-x-hidden bg-background">
                <section>
                    <div className="py-24 md:pb-32 lg:pb-36 lg:pt-56">
                        <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 lg:block lg:px-12">
                            <div className="mx-auto max-w-2xl text-center lg:ml-0 lg:max-w-xl lg:text-left">
                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <h1 className="mt-8 text-balance text-5xl md:text-6xl lg:mt-16 xl:text-7xl font-serif font-medium leading-[1.1] text-foreground">
                                        Nagpur's Most <span className="text-primary italic">Loved</span> Beverages.
                                    </h1>
                                    <p className="mt-8 text-balance text-lg text-muted-foreground font-light tracking-wide">
                                        Cold Coco, Hot Coco, Coffee, Shakes, and Iced Tea. Discover why MOCOA hits different with our cocoa-first recipes.
                                    </p>
                                </motion.div>

                                <motion.div 
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                    className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
                                >
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-14 rounded-full pl-6 pr-4 text-base bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(220,38,38,0.5)]">
                                        <a href="#bestsellers">
                                            <span className="text-nowrap font-medium">Explore Menu</span>
                                            <ChevronRight className="ml-2 size-4" />
                                        </a>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="outline"
                                        className="h-14 rounded-full px-6 text-base border-secondary bg-transparent text-foreground hover:bg-secondary hover:text-foreground transition-all duration-300">
                                        <a href="#locations">
                                            <MapPin className="mr-2 size-4 text-primary" />
                                            <span className="text-nowrap font-medium">Find Nearest MOCOA</span>
                                        </a>
                                    </Button>
                                </motion.div>
                            </div>
                        </div>
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="aspect-[3/4] absolute right-0 top-0 w-full lg:w-[55%] overflow-hidden rounded-bl-[4rem] border-b border-l border-secondary/50 sm:aspect-video lg:aspect-auto lg:h-[90vh] z-0"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent lg:via-background/20 z-10"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
                            <img
                                className="size-full object-cover opacity-80"
                                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=3537&auto=format&fit=crop"
                                alt="Dark moody coffee"
                            />
                            
                            {/* Floating Badge */}
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                                className="absolute bottom-12 right-12 z-20 hidden md:flex items-center gap-4 bg-background/60 backdrop-blur-xl border border-secondary/50 p-4 rounded-2xl shadow-2xl"
                            >
                                <div className="flex -space-x-3">
                                    {[
                                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
                                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
                                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
                                    ].map((img, i) => (
                                        <img key={i} src={img} alt="Customer" className="w-10 h-10 rounded-full border-2 border-background object-cover" />
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center gap-1 mb-0.5">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="size-3 fill-primary text-primary" />)}
                                    </div>
                                    <p className="text-xs font-medium text-foreground">Loved by 10,000+ in Nagpur</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
                <section className="bg-background pb-12 pt-8 border-y border-secondary/30 relative z-10">
                    <div className="group relative m-auto max-w-7xl px-6">
                        <div className="flex flex-col items-center md:flex-row">
                            <div className="md:max-w-44 md:border-r border-secondary/50 md:pr-6 mb-6 md:mb-0">
                                <p className="text-center md:text-end text-sm text-muted-foreground uppercase tracking-widest font-medium">Loved by Our Community</p>
                            </div>
                            <div className="relative py-2 md:w-[calc(100%-11rem)]">
                                <InfiniteSlider
                                    durationOnHover={20}
                                    duration={40}
                                    gap={64}>
                                    {['Cold Coco', 'Hot Coco', 'Signature Coffee', 'Premium Shakes', 'Iced Tea', 'Mocktails', 'Bubble Tea'].map((item, i) => (
                                        <div key={i} className="flex items-center justify-center text-2xl font-serif italic text-muted-foreground/60 hover:text-primary transition-colors duration-300 cursor-default">
                                            {item}
                                        </div>
                                    ))}
                                </InfiniteSlider>

                                <div className="bg-gradient-to-r from-background absolute inset-y-0 left-0 w-32 z-10"></div>
                                <div className="bg-gradient-to-l from-background absolute inset-y-0 right-0 w-32 z-10"></div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

const menuItems = [
    { name: 'Menu', href: '#bestsellers' },
    { name: 'Our Story', href: '#about' },
    { name: 'Locations', href: '#locations' },
]

const HeroHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const { scrollYProgress } = useScroll()

    React.useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            setScrolled(latest > 0.02)
        })
        return () => unsubscribe()
    }, [scrollYProgress])

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className="group fixed z-50 w-full pt-4 transition-all duration-300">
                <div className={cn('mx-auto max-w-7xl rounded-full px-6 transition-all duration-500 lg:px-8', scrolled ? 'bg-background/80 backdrop-blur-xl border border-secondary/50 shadow-2xl py-2' : 'bg-transparent py-4')}>
                    <div className="relative flex flex-wrap items-center justify-between gap-6 lg:gap-0">
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <a
                                href="/"
                                aria-label="home"
                                className="flex items-center space-x-2 text-2xl font-serif font-bold tracking-widest text-foreground">
                                MOCOA<span className="text-primary">.</span>
                            </a>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden text-foreground">
                                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>

                            <div className="hidden lg:block">
                                <ul className="flex gap-10 text-sm font-medium tracking-wide uppercase">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <a
                                                href={item.href}
                                                className="text-muted-foreground hover:text-primary transition-colors duration-300">
                                                <span>{item.name}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="bg-background/95 backdrop-blur-xl group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-secondary p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base font-medium tracking-wide uppercase">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <a
                                                href={item.href}
                                                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                                                onClick={() => setMenuState(false)}>
                                                <span>{item.name}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                                <Button
                                    asChild
                                    size="sm"
                                    className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-6 font-medium">
                                    <a href="#locations" onClick={() => setMenuState(false)}>
                                        <span>Visit Us</span>
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
