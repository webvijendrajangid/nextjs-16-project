import Link from 'next/link'
import { Spotlight } from './ui/Spotlight'
import { Button } from "./ui/moving-border";

function HeroSection () {
  return (
    <div className='h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0 px-4 border-b border-red-950/50'>
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="red"
      />
      <div className='p-4 relative z-10 w-full text-center'>
        <h1 className='mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to neutral-400'>Master Art Of music courses</h1>
        <p className='mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto'>Discover amazing content and join our community.</p>
        <div className='mt-8'>
          <Link href={"/courses"}>
            <Button borderRadius="1.2rem">
              Explore Courses
            </Button>
          </Link>
        </div>
        
      </div>  
    </div>
  )
}

export default HeroSection