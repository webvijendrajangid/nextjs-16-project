'use client'
import Link from 'next/link'
import courseData from '../data/music_courses.json'
import { Button } from "./ui/moving-border";
import { BackgroundGradient } from './ui/background-gradient'

// Define Data type of json file
interface CourseType{
    id: number,
    title: string,
    slug: string,
    description: string,
    price: number,
    instructor: string,
    isFeatured: boolean,
        
}

function FeaturedCourses() {
    const featuredCourses = courseData.courses.filter((course:CourseType) => course.isFeatured)

  return (
    <div className='py-12 bg-gray-900 px-4 border-b border-red-950/50'>
        {/* Heading */}
        <div>
            <div className='text-center'>
                <h2 className='text-2xl md:text-3xl font-extrabold text-white'>Featured Courses</h2>
                <p className='mt-4 text-lg text-gray-300'>Explore our handpicked selection of top-rated courses designed to elevate your skills and knowledge.</p>
            </div>
        </div>
        {/* Card List */}
        <div className='mt-12'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center text-white'>
                {featuredCourses.map((course:CourseType)=> (
                   <div key={course.id} className="flex justify-center">
                        <BackgroundGradient className='flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm'>
                            <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow w-full">
                                <h3 className="text-lg sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">{course.title}</h3>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-grow">{course.description}</p>
                                <Link href={`/courses/${course.slug}`} className='mt-4'>Learn More</Link>
                            </div>
                        </BackgroundGradient>
                   </div>
                ))}
            </div>
        </div>
        
        {/* View All Button */}
        <div className='mt-12 text-center'>
            <Link href="/courses" className='p-4'>
                <Button borderRadius="1.2rem">
                    View All Courses
                </Button>
            </Link>
        </div>
    </div>
  )
}

export default FeaturedCourses