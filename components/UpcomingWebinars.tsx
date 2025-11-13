"use client";
import Link from "next/link"
import { Button } from "./ui/moving-border";
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

    const featuredWebinars = [
        {
            title: 'Understanding Music Theory',
            description:
                'Dive deep into the fundamentals of music theory and enhance your musical skills.',
            slug: 'understanding-music-theory',
            isFeatured: true,
        },
        {
            title: 'The Art of Songwriting',
            description:
                'Learn the craft of songwriting from experienced musicians and songwriters.',
            slug: 'the-art-of-songwriting',
            isFeatured: true,
        },
        {
            title: 'Mastering Your Instrument',
            description:
                'Advanced techniques to master your musical instrument of choice.',
            slug: 'mastering-your-instrument',
            isFeatured: true,
        },
        {
            title: 'Music Production Essentials',
            description:
                'Get started with music production with this comprehensive overview.',
            slug: 'music-production-essentials',
            isFeatured: true,
        },
        // Added two more webinars
        {
            title: 'Live Performance Techniques',
            description:
                'Enhance your live performance skills with expert tips and strategies.',
            slug: 'live-performance-techniques',
            isFeatured: true,
        },
        {
            title: 'Digital Music Marketing',
            description:
                'Learn how to promote your music effectively in the digital age.',
            slug: 'digital-music-marketing',
            isFeatured: true,
        },
    ];

  return (
    <div className="py-12 px-4 bg-gray-900 border-b border-red-950/50">
        <div className="max-w-7xl mx-auto">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">FEATURED WEBINARS</h2>
                <p className="mt-4 text-lg text-gray-300">Enhance Your Musical Journey</p>
            </div>

            <div className="max-w-5xl mx-auto md:px-8">
                <HoverEffect items={featuredWebinars.map(webinar => (
                    {
                        title: webinar.title,
                        description: webinar.description,
                        link: `/webinars/${webinar.slug}`
                    }
                ))} />
            </div>

            <div className='text-center'>
                <Link href="/courses">
                    <Button borderRadius="1.2rem">
                        View All Courses
                    </Button>
                </Link>
            </div>
        </div>
    </div>
  )
}
export default UpcomingWebinars