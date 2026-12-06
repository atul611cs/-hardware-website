import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { submitInquiry } from '../api/inquiry.js'

const buildDefaultMessage = (productName, sku, size) => {
  if (!productName) return ''
  const details = [sku && `SKU: ${sku}`, size && `Size: ${size}`].filter(Boolean).join(', ')
  return `Requesting a quote for: ${productName}${details ? ` (${details})` : ''}\n\nQuantity / Finish / Requirements: `
}

const Contact = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const productName = searchParams.get('product') || ''
  const productId = searchParams.get('productId') || ''
  const sku = searchParams.get('sku') || ''
  const size = searchParams.get('size') || ''
  const productKey = `${productName}|${productId}|${sku}|${size}`

  const [syncedKey, setSyncedKey] = useState(productKey)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: buildDefaultMessage(productName, sku, size),
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  if (syncedKey !== productKey) {
    setSyncedKey(productKey)
    setForm((prev) => ({
      ...prev,
      message: buildDefaultMessage(productName, sku, size),
    }))
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const clearSelectedProduct = () => {
    setSearchParams({}, { replace: true })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const items = productId
        ? [{ productId, quantity: 1, notes: size ? `Size: ${size}` : '' }]
        : []
      await submitInquiry({ ...form, items })
      setSuccess(true)
      setForm({ name: '', email: '', phone: '', company: '', message: '' })
      if (productKey !== '|||') {
        setSearchParams({}, { replace: true })
      }
    } catch (_err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='bg-[#0A0A0A] text-[#F5F0E6] min-h-screen py-14 md:py-20 selection:bg-[#C89E47]/30 selection:text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        <div className='mb-12 md:mb-16 max-w-2xl'>
          <span className='text-xs font-semibold uppercase tracking-[0.24em] text-[#C89E47] mb-3 block'>
            Direct Factory Desk
          </span>
          <h1 className='font-display text-4xl md:text-5xl font-semibold text-[#F5F0E6] mb-3 tracking-tight'>Get in Touch</h1>
          <p className='text-[#A39A8A] text-lg font-light'>Send us an inquiry and we will get back to you within 24 hours.</p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start'>
          {/* Form Card */}
          <div>
            {success ? (
              <div className='glass-panel rounded-3xl p-10 text-center bg-[#141311]/90 border border-[#C89E47]/50 shadow-[0_0_30px_rgba(200,158,71,0.2)]'>
                <div className='w-14 h-14 rounded-2xl bg-[#C89E47]/20 border border-[#C89E47]/50 mx-auto flex items-center justify-center text-[#C89E47] text-2xl mb-4'>
                  ✓
                </div>
                <h3 className='font-display font-semibold text-xl text-[#F5F0E6] mb-2'>Inquiry Sent!</h3>
                <p className='text-sm text-[#A39A8A] mb-5'>We will get back to you within 24 hours.</p>
                <button onClick={() => setSuccess(false)} className='text-sm text-[#C89E47] hover:text-[#F5F0E6] underline underline-offset-4 transition-colors'>
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='bg-[#141311]/70 backdrop-blur-md border border-[#C89E47]/30 rounded-3xl p-8 md:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] space-y-7'>
                {productName && (
                  <div className='rounded-2xl bg-[#0A0A0A]/80 border border-[#C89E47]/40 p-4 flex items-start justify-between gap-3'>
                    <div className='min-w-0'>
                      <span className='text-[10px] font-bold uppercase tracking-widest text-[#C89E47] block mb-1'>
                        Requesting Quote For
                      </span>
                      <p className='text-sm font-semibold text-[#F5F0E6] leading-snug'>
                        {productName}
                      </p>
                      {(sku || size) && (
                        <p className='text-xs text-[#A39A8A] font-mono mt-1'>
                          {[sku && `SKU: ${sku}`, size && `Size: ${size}`].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                    <button
                      type='button'
                      onClick={clearSelectedProduct}
                      className='text-xs text-[#A39A8A] hover:text-[#C89E47] shrink-0 underline underline-offset-2'
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <div className='field-float'>
                    <input type='text' name='name' id='name' value={form.name} onChange={handleChange} required placeholder='Your name' />
                    <label htmlFor='name'>Name *</label>
                  </div>
                  <div className='field-float'>
                    <input type='text' name='company' id='company' value={form.company} onChange={handleChange} placeholder='Company name' />
                    <label htmlFor='company'>Company</label>
                  </div>
                </div>

                <div className='field-float'>
                  <input type='email' name='email' id='email' value={form.email} onChange={handleChange} required placeholder='your@email.com' />
                  <label htmlFor='email'>Email *</label>
                </div>

                <div className='field-float'>
                  <input type='tel' name='phone' id='phone' value={form.phone} onChange={handleChange} placeholder='+91 98765 43210' />
                  <label htmlFor='phone'>Phone</label>
                </div>

                <div className='field-float'>
                  <textarea name='message' id='message' value={form.message} onChange={handleChange} required rows={5} placeholder='Tell us about your requirements — product, quantity, finish, destination...' className='resize-none' />
                  <label htmlFor='message'>Message *</label>
                </div>

                {error && <p className='text-sm text-red-400 font-mono'>{error}</p>}

                <button
                  type='submit'
                  disabled={loading}
                  className='w-full inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-b from-[#C89E47] to-[#A87E27] text-[#0A0A0A] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(200,158,71,0.3)] hover:shadow-[0_0_30px_rgba(200,158,71,0.5)] hover:scale-[1.02] border border-[#EAC775]/50 transition-all duration-300 disabled:opacity-50'
                >
                  {loading ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Contact Details & Hours */}
          <div className='space-y-8 md:pt-2 flex flex-col justify-start'>
            <div className='bg-[#141311]/70 backdrop-blur-md border border-[#C89E47]/30 rounded-2xl p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'>
              <h3 className='font-display font-semibold text-lg text-[#F5F0E6] mb-5'>Contact Information</h3>
              <ul className='space-y-4 text-sm text-[#A39A8A]'>
                <li className='flex items-start gap-3.5'>
                  <span className='text-[#C89E47] font-semibold shrink-0'>Loc:</span>
                  <span className='leading-relaxed'>B-3 Industrial Estate, Near Exhibition Ground, Aligarh</span>
                </li>
                <li className='flex items-center gap-3.5'>
                  <span className='text-[#C89E47] font-semibold shrink-0'>Email:</span>
                  <a href='mailto:contactbalaji03@gmail.com' className='hover:text-[#C89E47] transition-colors duration-300'>contactbalaji03@gmail.com</a>
                </li>
              </ul>
            </div>

            <div className='bg-[#141311]/70 backdrop-blur-md border border-[#C89E47]/30 rounded-2xl p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'>
              <h3 className='font-display font-semibold text-lg text-[#F5F0E6] mb-5'>Business Hours</h3>
              <ul className='space-y-3.5 text-sm text-[#A39A8A]'>
                <li className='flex justify-between gap-4 border-b border-white/10 pb-2.5'><span>Monday - Friday</span><span>9:00 AM - 6:00 PM</span></li>
                <li className='flex justify-between gap-4 border-b border-white/10 pb-2.5'><span>Saturday</span><span>9:00 AM - 2:00 PM</span></li>
                <li className='flex justify-between gap-4'><span>Sunday</span><span className='text-[#C89E47] font-medium'>Closed</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
