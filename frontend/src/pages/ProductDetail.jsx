import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { getProductBySlug } from '../api/products.js'

const ProductDetail = () => {
  const { slug } = useParams()
  const [imageState, setImageState] = useState({ slug, index: 0 })
  const [activeSize, setActiveSize] = useState(null)
  const [expandedSlug, setExpandedSlug] = useState(null)
  const [showBar, setShowBar] = useState(false)
  const heroRef = useRef(null)
  const descExpanded = expandedSlug === slug

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => getProductBySlug(slug),
  })

  const product = data?.data
  const sizes = product?.specs
    ? Array.from(new Set(product.specs.filter((s) => s.size).map((s) => s.size)))
    : []
  const currentSize =
    activeSize && sizes.includes(activeSize) ? activeSize : sizes.length > 0 ? sizes[0] : null

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setShowBar(!entry.isIntersecting),
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [product])

  const displaySpecs = (product?.specs || []).filter(
    (spec) => !spec.size || spec.size === currentSize
  )

  const quoteParams = new URLSearchParams()
  if (product?.name) quoteParams.set('product', product.name)
  if (product?.id) quoteParams.set('productId', product.id)
  if (product?.sku) quoteParams.set('sku', product.sku)
  if (currentSize) quoteParams.set('size', currentSize)
  const quoteUrl = `/contact?${quoteParams.toString()}`

  const images = product?.images || []
  const rawImageIndex = imageState.slug === slug ? imageState.index : 0
  const activeImage = images.length > 0 ? Math.min(rawImageIndex, images.length - 1) : 0
  const selectImage = (index) => setImageState({ slug, index })

  const currentImageUrl =
    images.length > 0 ? images[activeImage]?.url : null

  const showDescToggle =
    Boolean(product?.description) &&
    (product.description.trim().length > 95 || product.description.includes('\n'))

  const descriptionSection = product?.description ? (
    <div className='rounded-2xl bg-[#12110F]/60 border border-[#C89E47]/15 p-4 sm:p-5'>
      <span className='text-[11px] font-bold uppercase tracking-widest text-[#C89E47] mb-2 block'>
        Product Overview
      </span>
      <p
        className={`text-[#C5BDB0] text-sm sm:text-base leading-relaxed ${
          descExpanded ? '' : 'line-clamp-2'
        }`}
      >
        {product.description}
      </p>
      {showDescToggle && (
        <button
          type='button'
          onClick={() => setExpandedSlug(descExpanded ? null : slug)}
          className='mt-2 text-xs font-semibold text-[#C89E47] hover:text-[#EAC775] transition-colors inline-flex items-center gap-1'
        >
          {descExpanded ? 'View less' : 'View more'}
        </button>
      )}
    </div>
  ) : null

  if (isLoading) {
    return (
      <div className='bg-[#0A0A0A] min-h-screen text-[#F5F0E6] py-10 sm:py-14 md:py-20 overflow-x-hidden w-full'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='h-5 sm:h-6 bg-white/5 border border-white/10 rounded w-1/3 sm:w-1/4 mb-8 sm:mb-10 animate-pulse'></div>
          <div className='flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-start'>
            <div className='w-full max-w-[90vw] sm:max-w-full mx-auto bg-[#12110F]/80 border border-[#C89E47]/20 rounded-2xl h-[280px] sm:h-[380px] md:h-[460px] animate-pulse'></div>
            <div className='w-full space-y-4 sm:space-y-6'>
              <div className='h-5 sm:h-6 bg-white/5 border border-white/10 rounded-md animate-pulse w-1/3 sm:w-1/4'></div>
              <div className='h-10 sm:h-12 bg-white/5 border border-white/10 rounded-xl animate-pulse w-4/5 sm:w-3/4'></div>
              <div className='h-20 sm:h-24 bg-white/5 border border-white/10 rounded-2xl animate-pulse'></div>
              <div className='h-48 sm:h-52 bg-white/5 border border-white/10 rounded-2xl animate-pulse'></div>
              <div className='h-12 sm:h-14 bg-white/5 border border-white/10 rounded-full animate-pulse w-full sm:w-1/2'></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className='bg-[#0A0A0A] min-h-screen text-[#F5F0E6] flex items-center justify-center p-4 overflow-x-hidden w-full'>
        <div className='max-w-md w-full mx-auto text-center bg-[#12110F]/90 backdrop-blur-xl border border-[#C89E47]/30 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'>
          <div className='w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#C89E47]/10 border border-[#C89E47]/30 flex items-center justify-center mx-auto mb-4 sm:mb-5 text-[#C89E47]'>
            <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' />
            </svg>
          </div>
          <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] mb-2 sm:mb-3'>Product not found</h2>
          <p className='text-[#C5BDB0] text-xs sm:text-sm mb-6 leading-relaxed font-normal'>
            This product may have been discontinued or the catalog link is incorrect.
          </p>
          <Link
            to='/products'
            className='inline-flex items-center justify-center w-full px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0A] bg-[#C89E47] hover:bg-[#d6aa52] rounded-full transition-all duration-300'
          >
            Browse all products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className='bg-[#0A0A0A] text-[#F5F0E6] min-h-screen pb-24 sm:pb-32 selection:bg-[#C89E47]/30 selection:text-white overflow-x-hidden w-full'>
      <div ref={heroRef} className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 md:py-14'>

        {/* Breadcrumb Navigation */}
        <nav className='flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#9C9485] mb-6 sm:mb-10 font-medium'>
          <Link to='/' className='hover:text-[#C89E47] transition-colors duration-300'>Home</Link>
          <span className='text-white/20'>/</span>
          <Link to='/products' className='hover:text-[#C89E47] transition-colors duration-300'>Products</Link>
          <span className='text-white/20'>/</span>
          {product.category?.parent && (
            <>
              <Link
                to={`/category/${product.category.parent.slug}`}
                className='hover:text-[#C89E47] transition-colors duration-300'
              >
                {product.category.parent.name}
              </Link>
              <span className='text-white/20'>/</span>
            </>
          )}
          {product.category && (
            <>
              <Link
                to={`/category/${product.category.slug}`}
                className='hover:text-[#C89E47] transition-colors duration-300'
              >
                {product.category.name}
              </Link>
              <span className='text-white/20'>/</span>
            </>
          )}
          <span className='text-[#C89E47] truncate max-w-[180px] sm:max-w-none'>{product.name}</span>
        </nav>

        {/* TWO-COLUMN LAYOUT: Stacks on mobile (flex-col), 2-col on desktop (lg:grid lg:grid-cols-2) */}
        <div className='flex flex-col lg:grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start'>

          {/* LEFT COLUMN: The Product Image Showcase */}
          <div className='w-full flex flex-col'>
            <div className='w-full max-w-[90vw] sm:max-w-full mx-auto relative flex items-center justify-center p-6 sm:p-8 md:p-12 bg-[#12110F]/80 border border-[#C89E47]/20 rounded-2xl overflow-hidden shadow-[inset_0_0_50px_rgba(200,158,71,0.05)] min-h-[280px] sm:min-h-[400px] md:min-h-[500px]'>
              <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,158,71,0.08)_0%,transparent_75%)] z-0 pointer-events-none' />

              {currentImageUrl ? (
                <img
                  src={currentImageUrl}
                  alt={product.name}
                  className='relative z-10 w-full max-w-[75vw] sm:max-w-sm lg:max-w-md h-auto max-h-[260px] sm:max-h-[380px] md:max-h-[440px] object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.85)] mx-auto transition-transform duration-300 hover:scale-105'
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/hinge-placeholder.svg'
                  }}
                />
              ) : (
                <div className='relative z-10 text-[#9C9485] text-xs sm:text-sm font-mono bg-white/5 px-4 py-2 rounded-xl border border-white/10'>
                  No image available
                </div>
              )}
            </div>

            {/* Thumbnail Gallery (if multiple images exist) */}
            {images.length > 1 && (
              <div className='flex gap-2.5 sm:gap-4 mt-4 sm:mt-5 overflow-x-auto pb-2 scrollbar-none'>
                {images.map((img, i) => (
                  <button
                    key={img.id || i}
                    onClick={() => selectImage(i)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border p-1.5 sm:p-2 transition-all duration-300 shrink-0 bg-[#12110F] ${activeImage === i
                      ? 'border-[#C89E47] shadow-[0_0_15px_rgba(200,158,71,0.4)] scale-105 bg-[#C89E47]/10'
                      : 'border-white/10 hover:border-[#C89E47]/40 opacity-70 hover:opacity-100'
                      }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img
                      src={img.url}
                      alt=''
                      className='w-full h-full object-contain'
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Product Description (Web view: below image) */}
            {descriptionSection && (
              <div className='hidden lg:block mt-5'>
                {descriptionSection}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: High-Readability UX, Variants, Specs & CTA */}
          <div className='w-full flex flex-col justify-start lg:pt-1'>

            {/* Category Badge */}
            {product.category && (
              <div className='mb-3 sm:mb-4'>
                <Link
                  to={`/category/${product.category.slug}`}
                  className='inline-block px-3 py-1 bg-[#1A1815] text-[#C89E47] text-[11px] sm:text-xs font-bold tracking-widest uppercase rounded border border-[#C89E47]/30 hover:border-[#C89E47] transition-colors'
                >
                  {product.category.parent
                    ? `${product.category.parent.name} · ${product.category.name}`
                    : product.category.name}
                </Link>
              </div>
            )}

            {/* Product Title */}
            <h1 className='font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#F5F0E6] mb-2 sm:mb-3 leading-snug'>
              {product.name}
            </h1>

            {/* SKU Badge */}
            {product.sku && (
              <div className='mb-4 sm:mb-5'>
                <span className='inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded bg-[#1A1815] border border-white/10 text-[11px] sm:text-xs font-mono text-[#9C9485]'>
                  <span className='w-1.5 h-1.5 rounded-full bg-[#C89E47]' />
                  SKU: <span className='text-[#F5F0E6] font-semibold'>{product.sku}</span>
                </span>
              </div>
            )}

            {/* Available Sizes Selector (right above Technical Specifications) */}
            {sizes.length > 0 && (
              <div className='mb-4 sm:mb-5'>
                <span className='text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C89E47] mb-2 block'>
                  Available Sizes
                </span>
                <div className='flex flex-wrap gap-2'>
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      type='button'
                      onClick={() => setActiveSize(sz)}
                      className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                        currentSize === sz
                          ? 'bg-[#C89E47] text-[#0A0A0A] shadow-[0_0_14px_rgba(200,158,71,0.4)] border border-[#C89E47]'
                          : 'bg-[#12110F] border border-[#C89E47]/30 text-[#F5F0E6] hover:border-[#C89E47] hover:text-[#C89E47]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Available Finishes (right above Technical Specifications) */}
            {product.finishes?.length > 0 && (
              <div className='mb-4 sm:mb-5'>
                <span className='text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#C89E47] mb-2 block'>
                  Available Finishes
                </span>
                <div className='flex flex-wrap gap-2'>
                  {product.finishes.map((finish) => (
                    <span
                      key={finish.id}
                      className='px-3.5 py-1.5 bg-[#12110F] border border-[#C89E47]/30 text-[#F5F0E6] text-xs font-medium rounded-full hover:border-[#C89E47] transition-all duration-300'
                    >
                      {finish.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* SPECIFICATIONS TABLE (Real DB specs filtered by selected size) */}
            {displaySpecs.length > 0 && (
              <div className='w-full rounded-2xl bg-[#12110F]/80 border border-[#C89E47]/20 p-4 sm:p-5 md:p-6 shadow-[inset_0_0_40px_rgba(200,158,71,0.03)] mb-5 sm:mb-6'>
                <div className='flex items-center justify-between pb-3 mb-2 border-b border-[#C89E47]/20'>
                  <span className='text-xs font-bold uppercase tracking-widest text-[#C89E47] flex items-center gap-2'>
                    <span className='w-2 h-2 rounded-full bg-[#C89E47]' />
                    Technical Specifications
                  </span>
                  {currentSize ? (
                    <span className='text-[10px] sm:text-[11px] font-mono text-[#9C9485] uppercase tracking-wider'>
                      Size: <span className='text-[#C89E47] font-semibold'>{currentSize}</span>
                    </span>
                  ) : (
                    <span className='text-[10px] sm:text-[11px] font-mono text-[#9C9485] uppercase tracking-wider'>
                      Direct Factory Specs
                    </span>
                  )}
                </div>

                <div className='max-h-[300px] sm:max-h-[350px] overflow-y-auto pr-1.5 sm:pr-2 custom-scrollbar space-y-0 divide-y divide-[#C89E47]/10'>
                  {displaySpecs.map((spec) => (
                    <div
                      key={spec.id}
                      className='flex justify-between items-center py-2.5 border-b border-[#C89E47]/10 hover:border-[#C89E47]/40 transition-colors duration-200 gap-3 sm:gap-4'
                    >
                      <span className='text-[#9C9485] font-medium tracking-wide text-xs sm:text-sm md:text-base shrink-0'>
                        {spec.key}
                      </span>
                      <span className='font-semibold text-right text-xs sm:text-sm md:text-base leading-snug text-[#F5F0E6]'>
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Product Description (Mobile & Tablet view: below Technical Specifications) */}
            {descriptionSection && (
              <div className='lg:hidden mb-5 sm:mb-6'>
                {descriptionSection}
              </div>
            )}

            {/* REQUEST A QUOTE CTA */}
            <div className='mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full'>
              <Link
                to={quoteUrl}
                className='w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-gradient-to-b from-[#C89E47] to-[#A87E27] text-[#0A0A0A] font-extrabold text-xs sm:text-sm tracking-widest uppercase shadow-[0_4px_20px_rgba(200,158,71,0.3)] hover:shadow-[0_4px_30px_rgba(200,158,71,0.5)] border border-[#EAC775]/50 transition-all duration-300 ease-in-out text-center hover:scale-[1.02] flex items-center justify-center gap-2.5 sm:gap-3'
              >
                <span>Request a Quote</span>
                <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2.5} d='M14 5l7 7m0 0l-7 7m7-7H3' />
                </svg>
              </Link>
              <Link
                to='/contact'
                className='btn-ghost w-full sm:w-auto text-center justify-center px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold tracking-wider uppercase border border-[#C89E47]/40 hover:border-[#C89E47] hover:scale-[1.02] transition-all duration-300'
              >
                Contact Engineering
              </Link>
            </div>

          </div>

        </div>

        {/* Manufacturing Assurance Highlights */}
        <section className='mt-12 sm:mt-16 md:mt-24 pt-8 sm:pt-12 md:pt-16 border-t border-white/5'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6'>
            <div className='p-4 sm:p-5 rounded-2xl bg-[#12110F]/80 border border-[#C89E47]/20'>
              <div className='text-xs font-bold uppercase tracking-wider text-[#C89E47] mb-1'>
                Material Purity
              </div>
              <div className='text-sm text-[#F5F0E6] font-semibold'>
                Tested Steel & SS Alloys
              </div>
              <div className='text-xs text-[#9C9485] mt-1'>
                Zero porosity, high tensile strength
              </div>
            </div>

            <div className='p-4 sm:p-5 rounded-2xl bg-[#12110F]/80 border border-[#C89E47]/20'>
              <div className='text-xs font-bold uppercase tracking-wider text-[#C89E47] mb-1'>
                Surface Protection
              </div>
              <div className='text-sm text-[#F5F0E6] font-semibold'>
                In-House Plating & Coating
              </div>
              <div className='text-xs text-[#9C9485] mt-1'>
                Chrome, Zinc, Brass, Textured Black
              </div>
            </div>

            <div className='p-4 sm:p-5 rounded-2xl bg-[#12110F]/80 border border-[#C89E47]/20'>
              <div className='text-xs font-bold uppercase tracking-wider text-[#C89E47] mb-1'>
                Custom Tooling
              </div>
              <div className='text-sm text-[#F5F0E6] font-semibold'>
                In-House Tool & Die Shop
              </div>
              <div className='text-xs text-[#9C9485] mt-1'>
                Custom dies made to CAD drawings
              </div>
            </div>

            <div className='p-4 sm:p-5 rounded-2xl bg-[#12110F]/80 border border-[#C89E47]/20'>
              <div className='text-xs font-bold uppercase tracking-wider text-[#C89E47] mb-1'>
                Global Logistics
              </div>
              <div className='text-sm text-[#F5F0E6] font-semibold'>
                Export-Grade Packaging
              </div>
              <div className='text-xs text-[#9C9485] mt-1'>
                Palletized container dispatch
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* Floating Bottom Sticky Bar */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className='fixed bottom-0 inset-x-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-2xl border-t border-[#C89E47]/30 shadow-[0_-10px_35px_rgba(0,0,0,0.85)]'
          >
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-4'>
              <div className='min-w-0'>
                <p className='font-display font-bold text-xs sm:text-sm md:text-base text-[#F5F0E6] truncate'>
                  {product.name}
                </p>
                {product.sku && (
                  <p className='text-[11px] sm:text-xs text-[#9C9485] truncate font-mono'>
                    SKU: {product.sku}
                  </p>
                )}
              </div>

              <div>
                <Link
                  to={quoteUrl}
                  className='inline-flex items-center justify-center shrink-0 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-gradient-to-b from-[#C89E47] to-[#A87E27] text-[#0A0A0A] font-extrabold text-[11px] sm:text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(200,158,71,0.3)] hover:scale-[1.03] transition-all duration-300'
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ProductDetail
