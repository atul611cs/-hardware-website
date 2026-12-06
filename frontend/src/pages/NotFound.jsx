import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='mesh-studio min-h-[calc(100vh-5rem)] text-[#F5F0E6] flex items-center justify-center px-4 py-16 sm:py-24 selection:bg-[#C89E47]/30 selection:text-white'>
      <div className='max-w-lg w-full text-center glass-panel p-8 sm:p-12'>
        <span className='inline-block text-xs font-semibold uppercase tracking-[0.26em] text-[#C89E47] mb-3'>
          Error 404
        </span>
        <h1 className='font-display text-6xl sm:text-7xl font-bold tracking-tight text-[#F5F0E6] mb-4'>
          404
        </h1>
        <h2 className='font-display text-xl sm:text-2xl font-semibold text-[#F5F0E6] mb-3'>
          Page Not Found
        </h2>
        <p className='text-sm sm:text-base text-[#A39A8A] leading-relaxed mb-8'>
          The page you are looking for does not exist, may have been moved, or the URL is incorrect.
        </p>
        <div className='flex flex-col sm:flex-row items-center justify-center gap-3'>
          <Link to='/' className='btn-primary w-full sm:w-auto'>
            Back to Home
          </Link>
          <Link to='/products' className='btn-ghost w-full sm:w-auto'>
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
