import { Link } from 'react-router-dom'

const tableOfContents = [
  { id: 'section-1', label: '1. What Information Do We Collect?' },
  { id: 'section-2', label: '2. How Do We Process Your Information?' },
  { id: 'section-3', label: '3. When and With Whom Do We Share Your Personal Information?' },
  { id: 'section-4', label: '4. Do We Use Cookies and Other Tracking Technologies?' },
  { id: 'section-5', label: '5. How Long Do We Keep Your Information?' },
  { id: 'section-6', label: '6. Do We Collect Information From Minors?' },
  { id: 'section-7', label: '7. What Are Your Privacy Rights?' },
  { id: 'section-8', label: '8. Controls for Do-Not-Track Features' },
  { id: 'section-9', label: '9. Do Other Regions Have Specific Privacy Rights?' },
  { id: 'section-10', label: '10. Do We Make Updates to This Notice?' },
  { id: 'section-11', label: '11. How Can You Contact Us About This Notice?' },
  { id: 'section-12', label: '12. How Can You Review, Update, or Delete the Data We Collect From You?' },
]

const PrivacyPolicy = () => {
  return (
    <div className='bg-[#0A0A0A] text-[#F5F0E6] min-h-screen py-12 md:py-20 selection:bg-[#C89E47]/30 selection:text-white'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>

        {/* Breadcrumb */}
        <nav className='flex items-center gap-2 text-xs text-[#A39A8A] mb-8 font-medium'>
          <Link to='/' className='hover:text-[#C89E47] transition-colors duration-300'>Home</Link>
          <span className='text-white/20'>/</span>
          <span className='text-[#C89E47]'>Privacy Policy</span>
        </nav>

        {/* Header */}
        <div className='mb-10 pb-8 border-b border-white/10'>
          <span className='text-xs font-semibold uppercase tracking-[0.24em] text-[#C89E47] mb-3 block'>
            Legal & Compliance
          </span>
          <h1 className='font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F5F0E6] mb-3'>
            Privacy Policy
          </h1>
          <p className='text-sm text-[#A39A8A] font-medium'>
            Last updated October 10, 2026
          </p>
        </div>

        {/* Main Content Card */}
        <div className='space-y-10 text-[#C5BDB0] text-sm sm:text-base leading-relaxed'>

          {/* Intro */}
          <section className='rounded-2xl bg-[#141311]/70 border border-[#C89E47]/25 p-6 sm:p-8 space-y-4'>
            <p>
              This Privacy Notice for <strong className='text-[#F5F0E6]'>BALAJI FOUNDERS AND ENGINEERS</strong> ("we," "us," or "our"), describes how and why we might access, collect, store, use, and/or share ("process") your personal information when you use our services ("Services"), including when you:
            </p>
            <ul className='list-disc pl-5 space-y-2 text-[#A39A8A]'>
              <li>
                Visit our website at{' '}
                <a
                  href='https://www.balajifoundersandengineers.com'
                  target='_blank'
                  rel='noreferrer'
                  className='text-[#C89E47] hover:underline break-all'
                >
                  https://www.balajifoundersandengineers.com
                </a>{' '}
                or any website of ours that links to this Privacy Notice
              </li>
              <li>Engage with us in other related ways, including any marketing or events</li>
            </ul>
            <p>
              <strong className='text-[#F5F0E6]'>Questions or concerns?</strong> Reading this Privacy Notice will help you understand your privacy rights and choices. We are responsible for making decisions about how your personal information is processed. If you do not agree with our policies and practices, please do not use our Services. If you still have any questions or concerns, please contact us at{' '}
              <a href='mailto:contactbalaji03@gmail.com' className='text-[#C89E47] hover:underline'>
                contactbalaji03@gmail.com
              </a>.
            </p>
          </section>

          {/* Summary of Key Points */}
          <section className='rounded-2xl bg-[#141311]/70 border border-[#C89E47]/25 p-6 sm:p-8 space-y-4'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              Summary of Key Points
            </h2>
            <p className='italic text-[#A39A8A]'>
              This summary provides key points from our Privacy Notice, but you can find out more details about any of these topics by clicking the link following each key point or by using our{' '}
              <a href='#toc' className='text-[#C89E47] hover:underline not-italic font-medium'>
                table of contents
              </a>{' '}
              below to find the section you are looking for.
            </p>

            <div className='space-y-3 pt-2'>
              <p>
                <strong className='text-[#F5F0E6]'>What personal information do we process?</strong> When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us and the Services, the choices you make, and the products and features you use. Learn more about{' '}
                <a href='#section-1' className='text-[#C89E47] hover:underline'>
                  personal information you disclose to us
                </a>.
              </p>
              <p>
                <strong className='text-[#F5F0E6]'>Do we process any sensitive personal information?</strong> Some of the information may be considered "special" or "sensitive" in certain jurisdictions, for example your racial or ethnic origins, sexual orientation, and religious beliefs. We do not process sensitive personal information.
              </p>
              <p>
                <strong className='text-[#F5F0E6]'>Do we collect any information from third parties?</strong> We do not collect any information from third parties.
              </p>
              <p>
                <strong className='text-[#F5F0E6]'>How do we process your information?</strong> We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We may also process your information for other purposes with your consent. We process your information only when we have a valid legal reason to do so. Learn more about{' '}
                <a href='#section-2' className='text-[#C89E47] hover:underline'>
                  how we process your information
                </a>.
              </p>
              <p>
                <strong className='text-[#F5F0E6]'>In what situations and with which parties do we share personal information?</strong> We may share information in specific situations and with specific third parties. Learn more about{' '}
                <a href='#section-3' className='text-[#C89E47] hover:underline'>
                  when and with whom we share your personal information
                </a>.
              </p>
              <p>
                <strong className='text-[#F5F0E6]'>What are your rights?</strong> Depending on where you are located geographically, the applicable privacy law may mean you have certain rights regarding your personal information. Learn more about{' '}
                <a href='#section-7' className='text-[#C89E47] hover:underline'>
                  your privacy rights
                </a>.
              </p>
              <p>
                <strong className='text-[#F5F0E6]'>How do you exercise your rights?</strong> The easiest way to exercise your rights is by submitting a{' '}
                <a href='#section-12' className='text-[#C89E47] hover:underline'>
                  data subject access request
                </a>, or by{' '}
                <a href='#section-11' className='text-[#C89E47] hover:underline'>
                  contacting us
                </a>. We will consider and act upon any request in accordance with applicable data protection laws.
              </p>
            </div>
          </section>

          {/* Table of Contents */}
          <section id='toc' className='scroll-mt-28 rounded-2xl bg-[#141311]/70 border border-[#C89E47]/25 p-6 sm:p-8'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] mb-4 tracking-tight'>
              Table of Contents
            </h2>
            <ul className='space-y-2 text-sm'>
              {tableOfContents.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className='text-[#C89E47] hover:text-[#EAC775] hover:underline uppercase font-medium tracking-wide transition-colors'
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 1 */}
          <section id='section-1' className='scroll-mt-28 space-y-4'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              1. WHAT INFORMATION DO WE COLLECT?
            </h2>
            <h3 className='font-display text-base sm:text-lg font-semibold text-[#C89E47]'>
              Personal information you disclose to us
            </h3>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> We collect personal information that you provide to us.
            </p>
            <p>
              We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.
            </p>
            <p>
              <strong className='text-[#F5F0E6]'>Personal Information Provided by You.</strong> The personal information that we collect depends on the context of your interactions with us and the Services, the choices you make, and the products and features you use. The personal information we collect may include the following:
            </p>
            <ul className='list-disc pl-5 space-y-1 text-[#A39A8A]'>
              <li>names</li>
              <li>phone numbers</li>
              <li>email addresses</li>
            </ul>
            <p>
              <strong className='text-[#F5F0E6]'>Sensitive Information.</strong> We do not process sensitive information.
            </p>
            <p>
              All personal information that you provide to us must be true, complete, and accurate, and you must notify us of any changes to such personal information.
            </p>
          </section>

          {/* Section 2 */}
          <section id='section-2' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              2. HOW DO WE PROCESS YOUR INFORMATION?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We may also process your information for other purposes with your consent.
            </p>
            <p>
              <strong className='text-[#F5F0E6]'>We process your personal information for a variety of reasons, depending on how you interact with our Services, including:</strong>
            </p>
            <ul className='list-disc pl-5 space-y-2 text-[#A39A8A]'>
              <li>
                <strong className='text-[#F5F0E6]'>To respond to user inquiries/offer support to users.</strong> We may process your information to respond to your inquiries and solve any potential issues you might have with the requested service.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id='section-3' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              3. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> We may share information in specific situations described in this section and/or with the following third parties.
            </p>
            <p>We may need to share your personal information in the following situations:</p>
            <ul className='list-disc pl-5 space-y-2 text-[#A39A8A]'>
              <li>
                <strong className='text-[#F5F0E6]'>Business Transfers.</strong> We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id='section-4' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              4. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> We may use cookies and other tracking technologies to collect and store your information.
            </p>
            <p>
              We may use cookies and similar tracking technologies (like web beacons and pixels) to gather information when you interact with our Services. Some online tracking technologies help us maintain the security of our Services, prevent crashes, fix bugs, save your preferences, and assist with basic site functions.
            </p>
            <p>
              We also permit third parties and service providers to use online tracking technologies on our Services for analytics and advertising, including to help manage and display advertisements or to tailor advertisements to your interests. The third parties and service providers use their technology to provide advertising about products and services tailored to your interests which may appear either on our Services or on other websites.
            </p>
            <p>
              Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Notice.
            </p>
          </section>

          {/* Section 5 */}
          <section id='section-5' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              5. HOW LONG DO WE KEEP YOUR INFORMATION?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> We keep your information for as long as necessary to fulfill the purposes outlined in this Privacy Notice unless otherwise required by law.
            </p>
            <p>
              We will only keep your personal information for as long as it is necessary for the purposes set out in this Privacy Notice, unless a longer retention period is required or permitted by law (such as tax, accounting, or other legal requirements).
            </p>
            <p>
              When we have no ongoing legitimate business need to process your personal information, we will either delete or anonymize such information, or, if this is not possible (for example, because your personal information has been stored in backup archives), then we will securely store your personal information and isolate it from any further processing until deletion is possible.
            </p>
          </section>

          {/* Section 6 */}
          <section id='section-6' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              6. DO WE COLLECT INFORMATION FROM MINORS?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> We do not knowingly collect data from or market to children under 18 years of age.
            </p>
            <p>
              We do not knowingly collect, solicit data from, or market to children under 18 years of age, nor do we knowingly sell such personal information. By using the Services, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent’s use of the Services. If we learn that personal information from users less than 18 years of age has been collected, we will deactivate the account and take reasonable measures to promptly delete such data from our records. If you become aware of any data we may have collected from children under age 18, please contact us at{' '}
              <a href='mailto:contactbalaji03@gmail.com' className='text-[#C89E47] hover:underline'>
                contactbalaji03@gmail.com
              </a>.
            </p>
          </section>

          {/* Section 7 */}
          <section id='section-7' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              7. WHAT ARE YOUR PRIVACY RIGHTS?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> You may review, change, or terminate your account at any time, depending on your country, province, or state of residence.
            </p>
            <p>
              <strong className='text-[#F5F0E6] underline underline-offset-4'>Withdrawing your consent:</strong> If we are relying on your consent to process your personal information, which may be express and/or implied consent depending on the applicable law, you have the right to withdraw your consent at any time. You can withdraw your consent at any time by contacting us by using the contact details provided in the section{' '}
              <a href='#section-11' className='text-[#C89E47] hover:underline'>
                "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?"
              </a>{' '}
              below.
            </p>
            <p>
              However, please note that this will not affect the lawfulness of the processing before its withdrawal nor, when applicable law allows, will it affect the processing of your personal information conducted in reliance on lawful processing grounds other than consent.
            </p>
            <p>
              <strong className='text-[#F5F0E6] underline underline-offset-4'>Cookies and similar technologies:</strong> Most Web browsers are set to accept cookies by default. If you prefer, you can usually choose to set your browser to remove cookies and to reject cookies. If you choose to remove cookies or reject cookies, this could affect certain features or services of our Services.
            </p>
            <p>
              If you have questions or comments about your privacy rights, you may email us at{' '}
              <a href='mailto:contactbalaji03@gmail.com' className='text-[#C89E47] hover:underline'>
                contactbalaji03@gmail.com
              </a>.
            </p>
          </section>

          {/* Section 8 */}
          <section id='section-8' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              8. CONTROLS FOR DO-NOT-TRACK FEATURES
            </h2>
            <p>
              Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track ("DNT") feature or setting you can activate to signal your privacy preference not to have data about your online browsing activities monitored and collected. At this stage, no uniform technology standard for recognizing and implementing DNT signals has been finalized. As such, we do not currently respond to DNT browser signals or any other mechanism that automatically communicates your choice not to be tracked online. If a standard for online tracking is adopted that we must follow in the future, we will inform you about that practice in a revised version of this Privacy Notice.
            </p>
          </section>

          {/* Section 9 */}
          <section id='section-9' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              9. DO OTHER REGIONS HAVE SPECIFIC PRIVACY RIGHTS?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> You may have additional rights based on the country you reside in.
            </p>

            <div className='space-y-3 pt-2'>
              <h3 className='font-display text-base sm:text-lg font-semibold text-[#C89E47]'>
                Australia and New Zealand
              </h3>
              <p>
                We collect and process your personal information under the obligations and conditions set by Australia's Privacy Act 1988 and New Zealand's Privacy Act 2020 (Privacy Act).
              </p>
              <p>
                This Privacy Notice satisfies the notice requirements defined in both Privacy Acts, in particular: what personal information we collect from you, from which sources, for which purposes, and other recipients of your personal information.
              </p>
              <p>
                If you do not wish to provide the personal information necessary to fulfill their applicable purpose, it may affect our ability to provide our services, in particular:
              </p>
              <ul className='list-disc pl-5 space-y-1 text-[#A39A8A]'>
                <li>offer you the products or services that you want</li>
                <li>respond to or help with your requests</li>
              </ul>
              <p>
                At any time, you have the right to request access to or correction of your personal information. You can make such a request by contacting us by using the contact details provided in the section{' '}
                <a href='#section-12' className='text-[#C89E47] hover:underline'>
                  "HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?"
                </a>
              </p>
              <p>
                If you believe we are unlawfully processing your personal information, you have the right to submit a complaint about a breach of the Australian Privacy Principles to the Office of the Australian Information Commissioner and breach of New Zealand's Privacy Principles to the Office of New Zealand Privacy Commissioner.
              </p>
            </div>

            <div className='space-y-3 pt-4'>
              <h3 className='font-display text-base sm:text-lg font-semibold text-[#C89E47]'>
                Republic of South Africa
              </h3>
              <p>
                At any time, you have the right to request access to or correction of your personal information. You can make such a request by contacting us by using the contact details provided in the section{' '}
                <a href='#section-12' className='text-[#C89E47] hover:underline'>
                  "HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?"
                </a>
              </p>
              <p>
                If you are unsatisfied with the manner in which we address any complaint with regard to our processing of personal information, you can contact the office of the regulator, the details of which are:
              </p>
              <div className='rounded-xl bg-[#141311]/70 border border-[#C89E47]/20 p-4 text-xs sm:text-sm space-y-1'>
                <p className='font-semibold text-[#F5F0E6]'>The Information Regulator (South Africa)</p>
                <p>
                  General enquiries:{' '}
                  <a href='mailto:enquiries@inforegulator.org.za' className='text-[#C89E47] hover:underline'>
                    enquiries@inforegulator.org.za
                  </a>
                </p>
                <p>
                  Complaints (complete POPIA/PAIA form 5):{' '}
                  <a href='mailto:PAIAComplaints@inforegulator.org.za' className='text-[#C89E47] hover:underline'>
                    PAIAComplaints@inforegulator.org.za
                  </a>{' '}
                  &amp;{' '}
                  <a href='mailto:POPIAComplaints@inforegulator.org.za' className='text-[#C89E47] hover:underline'>
                    POPIAComplaints@inforegulator.org.za
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Section 10 */}
          <section id='section-10' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              10. DO WE MAKE UPDATES TO THIS NOTICE?
            </h2>
            <p className='italic text-[#A39A8A]'>
              <strong className='text-[#F5F0E6] not-italic'>In Short:</strong> Yes, we will update this notice as necessary to stay compliant with relevant laws.
            </p>
            <p>
              We may update this Privacy Notice from time to time. The updated version will be indicated by an updated "Revised" date at the top of this Privacy Notice. If we make material changes to this Privacy Notice, we may notify you either by prominently posting a notice of such changes or by directly sending you a notification. We encourage you to review this Privacy Notice frequently to be informed of how we are protecting your information.
            </p>
          </section>

          {/* Section 11 */}
          <section id='section-11' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              11. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
            </h2>
            <p>
              If you have questions or comments about this notice, you may email us at{' '}
              <a href='mailto:contactbalaji03@gmail.com' className='text-[#C89E47] hover:underline'>
                contactbalaji03@gmail.com
              </a>{' '}
              or contact us by post at:
            </p>
            <div className='rounded-xl bg-[#141311]/70 border border-[#C89E47]/25 p-5 text-sm text-[#F5F0E6] leading-relaxed'>
              <p className='font-semibold'>BALAJI FOUNDERS AND ENGINEERS</p>
              <p className='text-[#A39A8A]'>B-3 Industrial Estate, Near Exhibition Ground</p>
              <p className='text-[#A39A8A]'>Aligarh, Uttar Pradesh 202001</p>
              <p className='text-[#A39A8A]'>India</p>
            </div>
          </section>

          {/* Section 12 */}
          <section id='section-12' className='scroll-mt-28 space-y-4 pt-6 border-t border-white/10'>
            <h2 className='font-display text-xl sm:text-2xl font-bold text-[#F5F0E6] tracking-tight'>
              12. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?
            </h2>
            <p>
              Based on the applicable laws of your country, you may have the right to request access to the personal information we collect from you, details about how we have processed it, correct inaccuracies, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. These rights may be limited in some circumstances by applicable law. To request to review, update, or delete your personal information, please{' '}
              <Link to='/contact' className='text-[#C89E47] hover:underline'>
                contact us directly
              </Link>{' '}
              or email{' '}
              <a href='mailto:contactbalaji03@gmail.com' className='text-[#C89E47] hover:underline'>
                contactbalaji03@gmail.com
              </a>.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
