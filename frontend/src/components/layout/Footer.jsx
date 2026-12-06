import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className='bg-[#0a0a0a] text-[#A39A8A] border-t border-[#C89E47]/20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-12'>

          <div className='col-span-1'>
            <div className='flex items-center gap-3.5 mb-5'>
              <div className='h-14 sm:h-16 flex items-center justify-center'>
                <img
                  src={logo}
                  alt='Balaji Founders & Engineers'
                  className='h-[52px] sm:h-[60px] w-auto object-contain drop-shadow-[0_0_15px_rgba(200,158,71,0.4)]'
                />
              </div>
              <div className='flex flex-col'>
                <span className='text-[#F5F0E6] font-display font-bold text-lg sm:text-xl tracking-tight leading-tight'>Balaji Founders & Engineers</span>
                <span className='text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C89E47] font-semibold leading-none mt-0.5'>ESTD 1980</span>
              </div>
            </div>
            <p className='text-sm leading-relaxed text-[#A39A8A]'>
              Manufacturers of premium architectural hardware,
              gate hardware, and aluminium fittings. Proudly made in India.
            </p>
          </div>

          <div>
            <h4 className='text-[#F5F0E6] text-xs font-semibold tracking-[0.18em] uppercase mb-5'>Products</h4>
            <ul className='space-y-2.5 text-sm'>
              <li><Link to='/category/architectural-hardware' className='hover:text-[#C89E47] transition-colors duration-300'>Architectural Hardware</Link></li>
              <li><Link to='/category/gate-hardware' className='hover:text-[#C89E47] transition-colors duration-300'>Gate Hardware</Link></li>
              <li><Link to='/category/ironmongery' className='hover:text-[#C89E47] transition-colors duration-300'>Ironmongery</Link></li>
              <li><Link to='/products' className='hover:text-[#C89E47] transition-colors duration-300'>View All Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className='text-[#F5F0E6] text-xs font-semibold tracking-[0.18em] uppercase mb-5'>Company</h4>
            <ul className='space-y-2.5 text-sm'>
              <li><Link to='/about' className='hover:text-[#C89E47] transition-colors duration-300'>About Us</Link></li>
              <li><Link to='/about' className='hover:text-[#C89E47] transition-colors duration-300'>Manufacturing</Link></li>
              <li><Link to='/about' className='hover:text-[#C89E47] transition-colors duration-300'>Milestones</Link></li>
              <li><Link to='/about' className='hover:text-[#C89E47] transition-colors duration-300'>Sustainability</Link></li>
              <li><Link to='/contact' className='hover:text-[#C89E47] transition-colors duration-300'>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className='text-[#F5F0E6] text-xs font-semibold tracking-[0.18em] uppercase mb-5'>Get in Touch</h4>
            <ul className='space-y-3 text-sm'>
              <li className='flex gap-2'>
                <span className='shrink-0 text-[#C89E47] font-semibold'>Loc:</span>
                <span>B-3 Industrial Estate, Near Exhibition Ground, Aligarh</span>
              </li>
              <li className='flex gap-2'>
                <span className='shrink-0 text-[#C89E47] font-semibold'>Email:</span>
                <a href='mailto:contactbalaji03@gmail.com' className='hover:text-[#C89E47] transition-colors duration-300'>contactbalaji03@gmail.com</a>
              </li>
            </ul>

            {/* Glassmorphism Embedded Google Map */}
            <div className='w-full h-44 mt-4 rounded-2xl overflow-hidden border border-[#C89E47]/30 bg-white/5 backdrop-blur-md group hover:border-[#C89E47] hover:shadow-[0_0_15px_rgba(200,158,71,0.15)] transition-all duration-300'>
              <iframe
                src='https://maps.google.com/maps?q=B-3+Industrial+Estate,+Near+Exhibition+Ground,+Aligarh,+Uttar+Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed'
                className='w-full h-full border-0 grayscale-[20%] invert-[90%] hue-rotate-[180deg] contrast-[85%]'
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
                title='Company Location'
              ></iframe>
            </div>
          </div>

        </div>
      </div>

      <div className='border-t border-white/10'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-2 text-xs'>
          <span>© {new Date().getFullYear()} Balaji Founders & Engineers. All rights reserved.</span>
          <div className='flex gap-5'>
            <Link to='/privacy-policy' className='hover:text-[#C89E47] transition-colors duration-300'>Privacy Policy</Link>
            <Link to='/terms' className='hover:text-[#C89E47] transition-colors duration-300'>Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
