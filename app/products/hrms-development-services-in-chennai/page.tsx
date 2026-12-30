'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import HrmsFeatureSections from '@/components/HrmsFeatureSections'
import { Shield, Cloud, Smartphone, MapPin, Clock, CheckCircle, MapPin as MapPinIcon, Calendar, DollarSign, FileText, Users, Settings, FileBarChart, IndianRupee, User, UserCheck, Crown, Database, Lock, RefreshCw, TrendingUp, Zap, BarChart, Building2, Gauge, Monitor, Rocket, Check, ArrowRight, ChevronDown, CalendarOff, Wallet, Bell, Star, Sparkles, Phone } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

// Add custom CSS for animations
const customStyles = `
  @keyframes flip-horizontal-once {
    0% {
      transform: rotateX(0deg);
    }
    50% {
      transform: rotateX(180deg);
    }
    100% {
      transform: rotateX(0deg);
    }
  }
  .animate-flip-once {
    animation: flip-horizontal-once 0.8s ease-in-out;
    animation-delay: 1s;
    animation-fill-mode: both;
  }
  @keyframes fadeInFromRight {
    0% {
      opacity: 0;
      transform: translateX(50px);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }
  @keyframes shimmer {
    0% {
      transform: translateX(-100%) skewX(-12deg);
    }
    100% {
      transform: translateX(200%) skewX(-12deg);
    }
  }
  .animate-shimmer {
    animation: shimmer 2s ease-in-out infinite;
  }
  .fade-bg {
    opacity: 0;
    animation: fadeInFromRight 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1s forwards;
  }
  .fade-image {
    opacity: 0;
    animation: fadeInFromRight 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1s forwards;
  }
`

export default function HRMSPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', companyName: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [countryCode, setCountryCode] = useState('+91')
  const [formErrors, setFormErrors] = useState<{ email?: string; phone?: string }>({})
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  const countryCodes = [
    { code: '+91', digits: 10, label: '🇮🇳 +91' },
    { code: '+1', digits: 10, label: '🇺🇸 +1' },
    { code: '+44', digits: 10, label: '🇬🇧 +44' },
    { code: '+61', digits: 9, label: '🇦🇺 +61' },
    { code: '+971', digits: 9, label: '🇦🇪 +971' },
    { code: '+65', digits: 8, label: '🇸🇬 +65' },
    { code: '+60', digits: 9, label: '🇲🇾 +60' },
    { code: '+94', digits: 9, label: '🇱🇰 +94' },
  ]
  const selectedCountry = countryCodes.find(c => c.code === countryCode)!
  const validateEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address'
  const validatePhone = (v: string) => {
    if (!v) return ''
    return v.replace(/\D/g, '').length === selectedCountry.digits ? '' : `Phone must be ${selectedCountry.digits} digits`
  }

  const [currentSlide, setCurrentSlide] = useState(0)
  
  const sliderImages = [
    '/assets/hrms-login-page.png',
    '/assets/hrms-attendance-page.png',
    '/assets/hrms-levae-management-page.png',
    '/assets/hrms-employee-management-page.png',
    '/assets/employee-detail-page.png',
    '/assets/support-team-page.png'
  ]
  
  // Auto slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const emailErr = validateEmail(formData.email)
    const phoneErr = validatePhone(formData.phone)
    if (emailErr || phoneErr) { setFormErrors({ email: emailErr, phone: phoneErr }); return }
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, phone: `${countryCode} ${formData.phone}`, product: 'HRMS' }),
      })
      const result = await response.json()
      if (result.success) {
        setFormData({ name: '', email: '', phone: '', companyName: '' })
        setFormErrors({})
        setShowModal(true)
      } else {
        alert('Failed to submit form. Please try again.')
      }
    } catch (error) {
      alert('Failed to submit form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const [openIndex, setOpenIndex] = useState(0)
  const roles = [
    {
      name: 'Employee',
      capabilities: [
        'Mark attendance',
        'Biometric attendance',
        'GPS check-in/out',
        'Raise Attendance regulation',
        'Apply leave',
        'Track leave balance',
        'Request work from home',
        'View salary and history',
        'Download payslips',
        'Upload documents',
        'Raise complaints',
        'View projects and tasks',
        'Submit assigned tasks',
        'View meetings',
        'Access learning (LMS)',
      ],
      image: '/assets/hrms-employee-access-management-software.webp',
    },
    {
      name: 'Manager',
      capabilities: [
        'Customize employee fields',
        'Holiday management',
        'Week-off configuration',
        'Geofence setup',
        'Biometric integration',
        'Enable work from home',
        'Branch monitoring',
        'Role assignment',
        'Handle complaints',
      ],
      image: '/assets/admin-control-management.webp',
    },
    {
      name: 'HR',
      capabilities: [
        'Manage employees',
        'Employee documents',
        'Onboarding and offboarding',
        'Approve leaves',
        'Approve attendance regulation',
        'Approve working from home',
        'Generate reports',
        'Configure salary policies',
        'Generate payroll',
        'Manage recruitment',
        'Manage LMS',
        'Manage teams',
        'Manage projects and tasks',
        'Schedule meetings',
        'Office expenses',
      ],
      image: '/assets/hr-management-software.webp',
    },
    {
      name: 'Reporting Manager',
      capabilities: [
        'Approve leaves',
        'Approve attendance regulation',
        'Approve working from home',
        'Manage projects and tasks',
      ],
      image: '/assets/hrms-employee-management.webp',
    },
    {
      name: 'Team Lead',
      capabilities: [
        'Monitor Team members',
        "Review the team's work",
        'Manage projects and tasks',
        "Team members' leave approvals",
        'Create events & deadlines',
        "Assign and review today's tasks",
      ],
      image: '/assets/hrms-support-management.webp',
    },
    {
      name: 'Super Admin',
      capabilities: [
        'Configure company settings',
        'Team management',
        'Office timing',
        'Org chart',
        'Project management',
        'Branch creation',
        'Subscription control',
      ],
      image: '/assets/hrms-super-admin.webp',
    },
  ]

  const commonFeatures = [
    'Add Employee', 'Employee Records', 'Complaints Management', 'Calendar Access',
    'Checkout Requests', 'Monthly Attendance Tracking', 'Attendance Records',
    'Role Management', 'Document Upload', 'Holiday Updater'
  ]

  const plans = [
    {
      name: 'Basic Plan', price: '₹4,000', originalPrice: '₹5,000 / month', period: '/ month', saving: '🪔 20% OFF',
      tagline: 'Perfect for small teams getting started with HR automation.',
      features: ['Employee Count(1 - 50)','Employee Management','Attendance Tracking','Leave Management','Holiday Calendar','Leave Request Approval','Salary Management','Email Support (Business Hours)','Initial Setup Assistance'],
      note: 'Best for startups and small teams.', highlighted: false, color: 'bg-blue-500'
    },
    {
      name: 'Pro Plan', price: '₹5,600', originalPrice: '₹7,000 / month', period: '/ month', saving: '🪔 20% OFF',
      tagline: 'Best for growing businesses needing better control and insights.',
      features: ['Employee Count(50 - 150)','All features in Basic Plan','Payslip Download','Employee Reports','Global Updater Tool',
      'Work From Home Management','Week-off Configuration','Priority Email & Chat Support',
      'Monthly Data Backup','Standard Security'],
      note: 'Best for growing businesses.', highlighted: true, color: 'bg-gradient-to-br from-[#870d23] to-[#a01129]'
    },
    {
      name: 'Enterprise Plan', price: '₹8,000', originalPrice: '₹10,000 / month', period: '/ month', saving: '🪔 20% OFF',
      tagline: 'Advanced solution for organizations with complex HR needs.',
      features: ['Employee Count(More than 150)','All features in Pro Plan','Daily Work Updates','Employee Overview Dashboard','Overtime Management & Approvals','HR Meeting Scheduling','Employee Meeting Management','24/7 Priority Support','Custom Feature Development (On Request)','Advanced Security & Data Control',],
      note: 'For organizations with complex HR needs.', highlighted: false, color: 'bg-emerald-500'
    }
  ]

  const yearlyPlans = [
    {
      name: 'Basic Plan', price: '₹48,000', originalPrice: '₹60,000 / year', period: '/ year', saving: '🪔 20% OFF',
      tagline: 'Perfect for small teams getting started with HR automation.',
      features: ['Employee Management','Attendance Tracking','Leave Management','Holiday Calendar','Leave Request Approval','Salary Management','Email Support (Business Hours)','Initial Setup Assistance'],
      note: 'Best for startups and small teams.', highlighted: false, color: 'bg-blue-500'
    },
    {
      name: 'Pro Plan', price: '₹67,200', originalPrice: '₹84,000 / year', period: '/ year', saving: '🪔 20% OFF',
      tagline: 'Best for growing businesses needing better control and insights.',
      features: ['All features in Basic Plan','Payslip Download','Employee Reports','Global Updater Tool',
      'Work From Home Management','Week-off Configuration','Priority Email & Chat Support',
      'Monthly Data Backup','Standard Security'],
      note: 'Best for growing businesses.', highlighted: true, color: 'bg-gradient-to-br from-[#870d23] to-[#a01129]'
    },
    {
      name: 'Enterprise Plan', originalPrice: '₹1,20,000 / year', price: '₹96,000', period: '/ year', saving: '🪔 20% OFF',
      tagline: 'Advanced solution for organizations with complex HR needs.',
      features: ['All features in Pro Plan','Daily Work Updates','Employee Overview Dashboard','Overtime Management & Approvals','HR Meeting Scheduling','Employee Meeting Management','24/7 Priority Support','Custom Feature Development (On Request)','Advanced Security & Data Control',],     
      note: 'For organizations with complex HR needs.', highlighted: false, color: 'bg-emerald-500'
    }
  ]

  const activePlans: any[] = billingCycle === 'monthly' ? plans : yearlyPlans

  const faqs = [
    { question: 'Does the HRMS allow GPS attendance and a biometric machine?', answer: 'Yes. Employees can punch in and out using GPS, and the admins can create geofences for the organization as a whole or for each branch individually. Employees can punch in and out via fingerprint, face detection, a door locking system, and a card QR scanner.' },
    { question: 'Does the HRMS support PF, ESI, and Professional Tax?', answer: 'Yes. It includes PF, ESI, professional tax, and LOP calculations with salary structures, OT policies, and automatic payslip generation based on your company policy.' },
    { question: 'Can the employees access the HRMS through their mobile phones?', answer: 'Yes. Fueldigi HRMS supports both Android and iOS, allowing employees to mark attendance, request leave, view salaries and payslips, and get instant notifications.' },
    { question: 'Can the HRMS be customized to fit my company’s requirements?', answer: 'Yes. We can customize policies, configurations, salary structures, and reports as per your company requirements.' },
    { question: 'Do you have a free trial?', answer: 'Yes, new businesses can try out the software before selecting a plan using the 14-day free trial period. A credit card is not needed.' },
    { question: 'Can you change the plan up or down?', answer: 'Yes, you can upgrade and downgrade your plans as per your business needs.' },
    { question: 'What is your refund policy?', answer: 'Our refund policy applies to refund requests. Duplicate payments, technical errors, and service activation fall under eligible cases.' }
  ]

  return (
    <div className="min-h-screen">
      <style jsx>{customStyles}</style>
      <Navbar />

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={() => setShowModal(false)}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl z-10" onClick={(e) => e.stopPropagation()}>
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Thank You!</h3>
            <p className="text-gray-600 text-lg mb-6">Thank you for submitting the form. We will reach you soon!</p>
            <button onClick={() => setShowModal(false)} className="bg-[#870d23] text-white font-bold px-8 py-3 rounded-2xl hover:bg-[#6b0a1c] transition-all duration-300 hover:scale-105">
              Close
            </button>
          </div>
        </div>
      )}
      <section className="relative min-h-screen overflow-hidden pt-20 md:pt-0">

        {/* Single H1 for SEO - shared across mobile and desktop */}
        <h1 className="sr-only">HRMS Development Services in Chennai for Smart Management</h1>

        {/* Mobile Layout - Stacked */}
        <div className="lg:hidden flex flex-col">
          {/* Content */}
          <div className="bg-white px-4 sm:px-6 py-6">
            <div className="text-center max-w-lg w-full mx-auto">
              <div className="mb-3">
                <span className="text-orange-500 font-semibold text-lg">Smart HRMS App</span>
              </div>
              <p className="text-3xl sm:text-4xl font-bold text-black mb-4 leading-tight">
                HRMS Development Services
                <span className="text-[#870d23]"> in Chennai </span>
                for Smart Management
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white px-4 sm:px-6 py-2">
            <div className="max-w-lg mx-auto">
              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-xl font-semibold text-gray-900 mb-4">Book a Free Demo</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23] focus:border-transparent"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => { setFormData({...formData, email: e.target.value}); setFormErrors(p => ({...p, email: validateEmail(e.target.value)})) }}
                      className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23] focus:border-transparent ${formErrors.email ? 'border-red-400' : 'border-gray-300'}`}
                      required
                    />
                    {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <div className="flex gap-2">
                        <select value={countryCode} onChange={(e) => { setCountryCode(e.target.value); setFormData(f => ({...f, phone: ''})) }} className="px-2 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23] bg-white text-sm">
                          {countryCodes.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                        </select>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={(e) => { const d = e.target.value.replace(/\D/g,''); if(d.length <= selectedCountry.digits){ setFormData({...formData, phone: d}); setFormErrors(p => ({...p, phone: validatePhone(d)})) } }}
                          className={`flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23] focus:border-transparent ${formErrors.phone ? 'border-red-400' : 'border-gray-300'}`}
                          required
                        />
                      </div>
                      {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
                    </div>
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23] focus:border-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-gradient-to-r from-[#870d23] to-[#a01129] text-white font-semibold rounded-lg hover:from-[#a01129] hover:to-[#870d23] transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50"
                  >
                    {isSubmitting ? 'Booking Demo...' : 'Book a Demo'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Download App Buttons */}
          <div className="bg-white px-4 sm:px-6 py-6">
            <div className="max-w-lg mx-auto">
              <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]">
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => window.open('https://apps.apple.com/us/app/fueldigi-hrms-payroll/id6765691587', '_blank')}
                    className="flex items-center justify-center gap-2 px-3 py-3 bg-black text-white rounded-lg text-sm animate-flip-once"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    Download for iOS
                  </button>
                  <button 
                    onClick={() => window.open('https://play.google.com/store/apps/details?id=com.fdm2025.attendancehrsystem', '_blank')}
                    className="flex items-center justify-center gap-2 px-3 py-3 bg-green-600 text-white rounded-lg text-sm animate-flip-once"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.609 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.395 12l2.303-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
                    </svg>
                    Download for Android
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Image Slider with Enhanced Indicators and Progress Bar */}
          <div className="pb-4">
            <div className="max-w-lg mx-auto">
              <div className="relative w-full h-[500px] sm:h-[550px]">
                <div className="absolute inset-0 bg-[#870d23] backdrop-blur-xl border border-[#870d23]/30 rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] overflow-hidden fade-image">
                  {/* Sliding Images Container */}
                  <div 
                    className="flex transition-transform duration-700 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {sliderImages.map((image, index) => (
                      <div
                        key={index}
                        className="w-full h-full flex-shrink-0 relative p-2"
                      >
                        <div className={`w-full h-full relative transition-all duration-1000 ${
                          index === currentSlide 
                            ? 'scale-100 opacity-100' 
                            : 'scale-95 opacity-70'
                        }`}>
                          <img
                            src={image}
                            alt={`HRMS Feature ${index + 1}`}
                            className="w-full h-full object-contain transition-all duration-1000 hover:scale-105 filter drop-shadow-2xl"
                          />
                          
                          {/* Image Overlay Effects */}
                          <div className={`absolute inset-0 bg-gradient-to-t from-[#870d23]/20 to-transparent rounded-2xl transition-opacity duration-500 ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0'
                          }`}></div>
                          
                          {/* Shimmer Effect on Active Image */}
                          {index === currentSlide && (
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-shimmer"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Enhanced Floating Animation Elements */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 rounded-full animate-bounce shadow-lg" style={{ animationDelay: '0s' }}></div>
                  <div className="absolute bottom-6 left-6 w-8 h-8 bg-white/15 rounded-full animate-bounce shadow-md" style={{ animationDelay: '1.5s' }}></div>
                  <div className="absolute top-1/2 left-3 w-6 h-6 bg-white/10 rounded-full animate-pulse shadow-sm"></div>
                  <div className="absolute top-1/4 right-3 w-4 h-4 bg-white/25 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
                  
                  {/* Rotating Background Elements */}
                  <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-24 h-24 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                  <div className="absolute bottom-1/3 right-1/4 w-16 h-16 border border-white/5 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
                  
                  {/* Enhanced Navigation Arrows */}
                  <button 
                    onClick={() => setCurrentSlide(currentSlide === 0 ? sliderImages.length - 1 : currentSlide - 1)}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/25 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/40 transition-all duration-300 hover:scale-110 shadow-xl border border-white/20 group z-10"
                  >
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={() => setCurrentSlide(currentSlide === sliderImages.length - 1 ? 0 : currentSlide + 1)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white/25 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/40 transition-all duration-300 hover:scale-110 shadow-xl border border-white/20 group z-10"
                  >
                    <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  
                  {/* Indicators + Progress Bar inside slider */}
                  <div className="absolute bottom-4 left-0 right-0 px-5 z-10">
                    <div className="flex justify-center items-center gap-2 mb-2">
                      {sliderImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`relative transition-all duration-500 ${
                            index === currentSlide
                              ? 'w-8 h-3 bg-white rounded-full shadow-lg'
                              : 'w-3 h-3 bg-white/40 rounded-full hover:bg-white/70'
                          }`}
                        >
                          {index === currentSlide && (
                            <div className="absolute inset-0 bg-white rounded-full animate-pulse opacity-50 scale-150"></div>
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full transition-all duration-700 ease-out relative"
                        style={{ width: `${((currentSlide + 1) / sliderImages.length) * 100}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full animate-shimmer"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Grid */}
        <div className="hidden lg:grid min-h-screen" style={{ gridTemplateColumns: '70% 30%' }}>
          {/* Left Content - White Background (70%) */}
          <div className="bg-white flex items-center justify-center px-12 py-16">
            <div className="w-full max-w-5xl">
              {/* Header Section with Proper Spacing */}
              <div className="mb-8">
                <span className="text-orange-500 font-semibold text-xl tracking-wide">Smart HRMS App</span>
              </div>
              
              <p className="text-5xl font-bold text-black leading-tight mb-12">
                HRMS Development Services
                <span className="text-[#870d23]"> in Chennai </span>
                for Smart Management
              </p>
              {/* 3-column: Points | Download Buttons | Form */}
              <div className="grid grid-cols-[1fr_auto_1fr] gap-6 items-start">

                {/* Column 1 - Glassmorphism Feature Points Box */}
                <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(135,13,35,0.15)] overflow-hidden h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-[#870d23]/5 rounded-2xl"></div>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#870d23]/10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                  <div className="relative z-10 space-y-4">
                    {[
                      { icon: <Shield className="w-4 h-4" />, label: 'Role-Based Smart Security' },
                      { icon: <Cloud className="w-4 h-4" />, label: 'Cloud-Native SaaS Platform' },
                      { icon: <Smartphone className="w-4 h-4" />, label: 'Mobile + Web Ready' },
                      { icon: <IndianRupee className="w-4 h-4" />, label: 'Inbuilt Payroll Configuration' },
                      { icon: <Clock className="w-4 h-4" />, label: 'Quick Setup' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 group hover:scale-105 transition-all duration-300">
                        <div className="bg-gradient-to-br from-[#870d23] to-[#a01129] text-white p-2.5 rounded-xl shadow-lg group-hover:rotate-6 transition-all duration-300 flex-shrink-0">
                          {item.icon}
                        </div>
                        <span className="text-gray-800 font-semibold text-sm group-hover:text-[#870d23] transition-colors duration-300">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 2 - Centered Download Buttons */}
                <div className="flex flex-col items-center justify-center gap-4 px-2 h-full">
                  {/* Animated divider line top */}
                  <div className="w-px flex-1 bg-gradient-to-b from-transparent via-[#870d23]/30 to-[#870d23]/60"></div>
                  
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={() => window.open('https://apps.apple.com/us/app/fueldigi-hrms-payroll/id6765691587', '_blank')}
                      className="flex items-center gap-2 px-4 py-2.5 bg-black text-white rounded-xl text-xs font-medium animate-flip-once hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-lg whitespace-nowrap"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                      iOS
                    </button>
                    <button
                      onClick={() => window.open('https://play.google.com/store/apps/details?id=com.fdm2025.attendancehrsystem', '_blank')}
                      className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl text-xs font-medium animate-flip-once hover:bg-green-700 hover:scale-105 transition-all duration-300 shadow-lg whitespace-nowrap"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3.609 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.395 12l2.303-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302L5.864 2.658z"/>
                      </svg>
                      Android
                    </button>
                  </div>

                  {/* Animated divider line bottom */}
                  <div className="w-px flex-1 bg-gradient-to-b from-[#870d23]/60 via-[#870d23]/30 to-transparent"></div>
                </div>

                {/* Column 3 - Glassmorphism Form */}
                <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(135,13,35,0.15)] overflow-hidden h-full">
                  <div className="absolute inset-0 bg-gradient-to-tl from-white/15 via-white/5 to-[#870d23]/5 rounded-2xl"></div>
                  <div className="absolute top-0 left-0 w-24 h-24 bg-[#870d23]/10 rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                  <div className="relative z-10">
                    <p className="text-base font-bold text-gray-900 mb-4 text-center">Book a Free Demo</p>
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-3 py-2.5 bg-white/20 backdrop-blur-md border border-white/25 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23]/40 focus:bg-white/30 transition-all duration-300 placeholder-gray-500 text-gray-900 text-sm"
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => { setFormData({...formData, email: e.target.value}); setFormErrors(p => ({...p, email: validateEmail(e.target.value)})) }}
                        className={`w-full px-3 py-2.5 bg-white/20 backdrop-blur-md border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23]/40 focus:bg-white/30 transition-all duration-300 placeholder-gray-500 text-gray-900 text-sm ${formErrors.email ? 'border-red-400' : 'border-white/25'}`}
                        required
                      />
                      {formErrors.email && <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>}
                      <div className="flex gap-1">
                        <select value={countryCode} onChange={(e) => { setCountryCode(e.target.value); setFormData(f => ({...f, phone: ''})) }} className="px-1 py-2.5 bg-white/20 backdrop-blur-md border border-white/25 rounded-lg focus:outline-none text-gray-900 text-xs">
                          {countryCodes.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                        </select>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={(e) => { const d = e.target.value.replace(/\D/g,''); if(d.length <= selectedCountry.digits){ setFormData({...formData, phone: d}); setFormErrors(p => ({...p, phone: validatePhone(d)})) } }}
                          className={`flex-1 px-3 py-2.5 bg-white/20 backdrop-blur-md border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23]/40 focus:bg-white/30 transition-all duration-300 placeholder-gray-500 text-gray-900 text-sm ${formErrors.phone ? 'border-red-400' : 'border-white/25'}`}
                          required
                        />
                      </div>
                      {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                        className="w-full px-3 py-2.5 bg-white/20 backdrop-blur-md border border-white/25 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#870d23]/40 focus:bg-white/30 transition-all duration-300 placeholder-gray-500 text-gray-900 text-sm"
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 bg-gradient-to-r from-[#870d23] to-[#a01129] text-white font-bold rounded-lg hover:from-[#a01129] hover:to-[#870d23] hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 text-sm"
                      >
                        {isSubmitting ? 'Booking...' : 'Book a Demo'}
                      </button>
                    </form>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Content - Brand Color Background with Image Slider (30%) */}
          <div className="bg-[#870d23] flex items-center justify-center p-6 fade-bg min-h-screen relative overflow-hidden" style={{ borderTopLeftRadius: '20%', borderBottomLeftRadius: '20%' }}>
            <div className="w-full h-full flex flex-col items-center justify-center relative">
              {/* Auto Sliding Images with Animations */}
              <div className="relative w-full h-[500px] flex items-center justify-center mb-8">
                {sliderImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 transform ${
                      index === currentSlide 
                        ? 'opacity-100 scale-100 rotate-0' 
                        : 'opacity-0 scale-95 rotate-3'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`HRMS Feature ${index + 1}`}
                      className="w-full h-full object-contain rounded-2xl shadow-2xl"
                    />
                  </div>
                ))}
                
                {/* Floating Animation Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white/15 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 -left-6 w-8 h-8 bg-white/10 rounded-full animate-pulse"></div>
              </div>
              
              {/* Slider Indicators */}
              <div className="flex space-x-3 mb-4">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 transform hover:scale-125 ${
                      index === currentSlide 
                        ? 'bg-white shadow-lg scale-110' 
                        : 'bg-white/40 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              
              {/* Progress Bar */}
              <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${((currentSlide + 1) / sliderImages.length) * 100}%` }}
                ></div>
              </div>
              
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-20 h-20 border border-white/30 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
                <div className="absolute bottom-20 right-10 w-16 h-16 border border-white/20 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/10 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#870d23]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block bg-[#870d23]/10 text-[#870d23] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                Multi-Tenant SaaS Platform
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#870d23] mb-6">
                About Fueldigi HRMS Platform
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-justify">
                Our HRMS solution provides a comprehensive employee management system that helps companies streamline day-to-day HR operations. Our system includes employee onboarding, attendance, leave management, payroll, training, learning sessions, and offboarding. Everything is managed in a single system, on the website and in the mobile app. Human Resources can now do their job from one single source of truth.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-justify">
                The platform operates on a secure multi-tenant <a href="https://www.fueldigi.in/" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800 transition-colors duration-200">SaaS model</a>. Different organizations can make use of this with full data segregation and robust security. Each individual is provided with data depending on their role.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-justify">
                Customization is possible as per client needs, including policy and workflow requirements, pay structure, and reporting. It conforms to Indian payroll procedures. Even as you grow and add new capabilities, there is no change in the process that your teams have followed earlier through this platform.
              </p>
              <p className="font-semibold text-gray-900 mb-3 text-base">
                Role-Based Login Support:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {roles.map((role) => (
                  <span
                    key={role.name}
                    className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm border border-gray-200 cursor-default hover:bg-[#870d23] hover:text-white hover:border-[#870d23] transition-colors duration-300 group"
                  >
                    <CheckCircle className="w-4 h-4 text-[#870d23] group-hover:text-[#ffcf3e] transition-colors" />
                    {role.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative pb-6 pl-6 sm:pb-8 sm:pl-8 max-w-[400px] mx-auto w-full">
              <div className="relative z-10 w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <img
                  src="/assets/hrms-playstore.webp"
                  alt="Fueldigi HRMS Platform"
                  className="w-full h-auto block object-cover"
                />
              </div>
              {/* White circular logo badge at bottom-left corner */}
              <div className="absolute bottom-0 left-0 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-4 border-white ring-2 ring-[#870d23]/15 shadow-[0_14px_35px_rgba(0,0,0,0.22)] flex items-center justify-center overflow-hidden p-2.5 sm:p-3 transform hover:scale-105 transition-transform duration-300">
                <img
                  src="/assets/custom-hrms.webp"
                  alt="Fueldigi HRMS Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-[#870d23] to-[#a01129] rounded-full opacity-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 6 Structured Feature Sections */}
      <HrmsFeatureSections />

      {/* Why Growing Companies Pick Fueldigi HRMS */}
      <section className="relative py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block bg-[#870d23]/10 text-[#870d23] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Why Fueldigi HRMS
            </span>
            <h4 className="text-3xl lg:text-4xl font-bold text-[#870d23]">
              Why Growing Companies Pick Fueldigi HRMS
            </h4>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-[0_12px_36px_rgba(15,23,42,0.06)] border border-gray-200 hover:border-[#870d23]/30 hover:shadow-[0_18px_42px_rgba(135,13,35,0.12)] transition-all duration-300 h-full">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="bg-[#870d23] text-[#ffcf3e] p-3 rounded-2xl shadow-md">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <p className="text-xl lg:text-2xl font-bold text-[#870d23]">
                  Made for How Your Business Runs
                </p>
              </div>
              <ul className="space-y-3.5">
                {[
                  { icon: <IndianRupee className="w-5 h-5" />, text: 'Our Payroll, including PF, ESI, PT, and LOP' },
                  { icon: <Building2 className="w-5 h-5" />, text: 'Ideal for startups, mid-sized firms, and corporate companies' },
                  { icon: <Settings className="w-5 h-5" />, text: 'Configurable according to your policies and processes' },
                  { icon: <Gauge className="w-5 h-5" />, text: 'Reduces manual HR activities by more than 80%' },
                  { icon: <Monitor className="w-5 h-5" />, text: 'Intuitive screens that even non-tech-savvy HR teams find easy to use' },
                  { icon: <Rocket className="w-5 h-5" />, text: 'Simple setup and quick launch' },
                  { icon: <Lock className="w-5 h-5" />, text: 'Role-based access to ensure data remains secure' },
                  { icon: <Smartphone className="w-5 h-5" />, text: 'Supports both mobile app and web' },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="text-[#870d23] bg-[#870d23]/10 p-1.5 rounded-lg flex-shrink-0 mt-0.5">
                      {item.icon}
                    </span>
                    <span className="text-black text-base leading-relaxed font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#870d23] to-[#5e0817] text-white rounded-3xl p-8 shadow-2xl border border-[#a01129]/40 transition-all duration-300 h-full">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="bg-white/15 text-[#ffcf3e] p-3 rounded-2xl border border-white/20">
                  <BarChart className="w-7 h-7" />
                </div>
                <p className="text-xl lg:text-2xl font-bold text-white">
                  What Your Business Gains
                </p>
              </div>
              <ul className="space-y-3.5">
                {[
                  { icon: <Shield className="w-5 h-5" />, text: 'Reduction in the cost of operations of HR' },
                  { icon: <Users className="w-5 h-5" />, text: 'Transparency for each employee' },
                  { icon: <Database className="w-5 h-5" />, text: 'Single source for all employee information' },
                  { icon: <BarChart className="w-5 h-5" />, text: 'Visibility of your employees in real time' },
                  { icon: <TrendingUp className="w-5 h-5" />, text: 'Scalable SaaS platform that can grow with you' },
                  { icon: <Settings className="w-5 h-5" />, text: 'Customization according to your needs' },
                  { icon: <Zap className="w-5 h-5" />, text: 'Efficient payroll processing with reduced errors' },
                  { icon: <Building2 className="w-5 h-5" />, text: 'Better control over branches and teams' },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="text-[#ffcf3e] bg-white/10 p-1.5 rounded-lg flex-shrink-0 mt-0.5">
                      {item.icon}
                    </span>
                    <span className="text-white/95 text-base leading-relaxed font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Role Access Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-[#870d23]">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center opacity-5"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="text-center mb-10">
            <span className="inline-block bg-white/10 text-[#ffcf3e] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 border border-white/15">
              Role-Based Permissions
            </span>
            <p className="text-3xl lg:text-4xl font-bold text-white">
              Tailored Access for Every Role
            </p>
          </div>

          <div className="mb-6">
            <div className="flex flex-wrap justify-center border-b border-gray-700 pb-4 gap-2 lg:gap-3">
              {roles.map((role, idx) => (
                <button
                  key={role.name}
                  onClick={() => setOpenIndex(idx)}
                  className={`text-xs sm:text-sm lg:text-base font-semibold transition-all duration-300 pb-2 relative text-center px-3.5 py-2 lg:px-5 lg:py-3 rounded-xl lg:rounded-2xl ${
                    openIndex === idx
                      ? 'text-white shadow-[inset_4px_4px_8px_#1a1a1a,inset_-4px_-4px_8px_#3a3a3a] bg-gray-800/70'
                      : 'text-gray-300 hover:text-white shadow-[4px_4px_8px_#1a1a1a,-4px_-4px_8px_#3a3a3a]'
                  }`}
                >
                  {role.name}
                  {openIndex === idx && (
                    <div className="absolute bottom-0 left-3 right-3 h-1 bg-gradient-to-r from-[#ffcf3e]/70 to-[#ffcf3e] rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gray-900/95 backdrop-blur-md border border-white/10 rounded-3xl p-6 lg:p-10 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 overflow-hidden">
                <img
                  src={roles[openIndex || 0].image}
                  alt={roles[openIndex || 0].name}
                  className="w-full h-64 lg:h-80 object-contain rounded-3xl"
                />
              </div>
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-5 lg:mb-6">
                  <p className="text-2xl lg:text-3xl font-bold text-white">
                    {roles[openIndex || 0].name}
                  </p>
                </div>
                <ul
                  className={`grid gap-3 ${
                    roles[openIndex || 0].capabilities.length > 6
                      ? 'sm:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {roles[openIndex || 0].capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <svg
                        className="w-5 h-5 text-[#ffcf3e] flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-200 text-sm lg:text-[15px]">{cap}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-8 text-[#ffcf3e] font-semibold text-base lg:text-lg hover:text-[#ffcf3e]/75 transition-colors inline-flex items-center gap-2"
                >
                  Connect With Us <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SaaS Architecture */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <p className="text-4xl lg:text-5xl font-bold text-[#870d23] text-center mb-6">SaaS Architecture</p>
          <p className="text-xl text-black text-center mb-12 max-w-3xl mx-auto">Enterprise-grade infrastructure built for scale and security</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <Database className="w-12 h-12 text-[#870d23] mb-4" />
              <p className="text-xl font-bold text-gray-900 mb-2">Multi-company support</p>
              <p className="text-black">Isolated data for each organization with secure access</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <Lock className="w-12 h-12 text-[#870d23] mb-4" />
              <p className="text-xl font-bold text-gray-900 mb-2">Secure tenant data separation</p>
              <p className="text-black">Complete data isolation between companies</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <Cloud className="w-12 h-12 text-[#870d23] mb-4" />
              <p className="text-xl font-bold text-gray-900 mb-2">Scalable cloud infrastructure</p>
              <p className="text-black">Grows with your business needs</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <RefreshCw className="w-12 h-12 text-[#870d23] mb-4" />
              <p className="text-xl font-bold text-gray-900 mb-2">Automatic backup</p>
              <p className="text-black">Your data is always safe and recoverable</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <Shield className="w-12 h-12 text-[#870d23] mb-4" />
              <p className="text-xl font-bold text-gray-900 mb-2">Centralized management</p>
              <p className="text-black">Control everything from one dashboard</p>
            </div>
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              <Clock className="w-12 h-12 text-[#870d23] mb-4" />
              <p className="text-xl font-bold text-gray-900 mb-2">Subscription-based access</p>
              <p className="text-black">Flexible plans that fit your budget</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#870d23]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#870d23]/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-10">
            <h4 className="text-2xl md:text-3xl font-bold text-[#870d23] mt-3">HRMS Pricing Plans</h4>
            <p className="text-gray-600 mt-3 max-w-lg mx-auto">No hidden charges. No long-term contracts. Save more with yearly billing.</p>
          </div>

          {/* Common Features Banner */}
          <div className="max-w-6xl mx-auto mb-10">
            <div className="bg-gradient-to-br from-[#870d23] to-[#a01129] rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
                <p className="text-white font-bold text-lg">Common Features — Available in All Plans</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {commonFeatures.map((f) => (
                  <div key={f} className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
                    <Check className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
                    <span className="text-white text-xs font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Toggle */}
          <div className="flex items-center justify-center mb-10">
            <div className="bg-white rounded-2xl p-1.5 shadow-[4px_4px_10px_#d1d5db,-4px_-4px_10px_#ffffff] flex">
              <button onClick={() => setBillingCycle('monthly')} className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${billingCycle === 'monthly' ? 'bg-gradient-to-r from-[#870d23] to-[#a01129] text-white shadow-lg' : 'text-gray-500 hover:text-gray-700'}`}>Monthly</button>
              <button onClick={() => setBillingCycle('yearly')} className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 ${billingCycle === 'yearly' ? 'bg-gradient-to-r from-[#870d23] to-[#a01129] text-white shadow-lg' : 'text-gray-500 hover:text-gray-700'}`}>Yearly</button>
            </div>
          </div>

          {billingCycle === 'yearly' && (
            <div className="flex justify-center mb-8 -mt-4">
              <div className="bg-green-50 border border-green-200 rounded-full px-4 py-2 flex items-center gap-2 mb-6">
                <span className="text-green-600">🎉</span>
                <span className="text-green-700 font-semibold text-sm">Yearly billing — pay once and save big!</span>
              </div>
            </div>
          )}

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {activePlans.map((plan: any) => (
              <div key={plan.name} className={`relative rounded-3xl p-8 transition-all duration-500 flex flex-col ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-[#870d23] to-[#a01129] text-white md:scale-105 shadow-2xl z-10'
                  : 'bg-white text-gray-900 border border-gray-200 shadow-lg hover:shadow-xl hover:-translate-y-1'
              }`}>
                {plan.highlighted && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#870d23] to-[#a01129] text-white text-sm font-bold px-5 py-1.5 rounded-full shadow-lg">⭐ Most Popular</span>}
                {/* {'saving' in plan && (
                  <span className={`absolute top-4 right-4 text-xs font-black px-3 py-1 rounded-full shadow-sm flex items-center gap-1 ${
                    plan.highlighted ? 'bg-[#ffcf3e] text-[#6b0a1c]' : 'bg-[#ffcf3e]/20 text-[#870d23] border border-[#ffcf3e]'
                  }`}>{plan.saving}</span>
                )} */}

                {/* Plan Header */}
                <div className={`w-10 h-10 rounded-2xl mb-4 flex items-center justify-center ${plan.highlighted ? 'bg-white/20' : 'bg-[#870d23]/10'}`}>
                  <div className={`w-4 h-4 rounded-full ${plan.color}`} />
                </div>
                <p className="text-xl font-bold mb-1">{plan.name}</p>
                <p className={`text-xs mb-4 ${plan.highlighted ? 'text-white/70' : 'text-gray-500'}`}>{plan.tagline}</p>
                <div className="mb-1">
                  {'originalPrice' in plan && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-4xl font-black ${plan.highlighted ? 'text-white' : 'text-[#870d23]'}`}>{(plan as any).originalPrice}</span>
                      {/* <span className="text-[11px] font-black text-[#680819] bg-[#ffcf3e] px-2 py-0.5 rounded-full uppercase tracking-wider">
                        20% OFF
                      </span> */}
                    </div>
                  )}
                  {/* <div className="flex items-end gap-1">
                    <span className={`text-4xl font-black ${plan.highlighted ? 'text-white' : 'text-[#870d23]'}`}>{plan.price}</span>
                    <span className={`text-sm mb-1 font-bold ${plan.highlighted ? 'text-white' : 'text-[#870d23]'}`}>{plan.period}</span>
                  </div> */}
                </div>
                <p className={`text-sm font-bold mb-5 ${plan.highlighted ? 'text-white' : 'text-[#870d23]'}`}>+ 18% GST</p>

                {/* Plan Features */}
                <div className={`rounded-2xl p-4 mb-4 ${plan.highlighted ? 'bg-white/10' : 'bg-gray-50'}`}>
                  <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${plan.highlighted ? 'text-amber-300' : 'text-[#870d23]'}`}>Plan Features</p>
                  <ul className="space-y-2">
                    {plan.features.map((f: string) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${plan.highlighted ? 'bg-white/20' : 'bg-[#870d23]/10'}`}>
                          <Check className={`w-2.5 h-2.5 ${plan.highlighted ? 'text-white' : 'text-[#870d23]'}`} />
                        </div>
                        <span className={plan.highlighted ? 'text-white/90' : 'text-gray-700'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className={`text-xs mb-4 ${plan.highlighted ? 'text-white/60' : 'text-gray-400'}`}>{plan.note}</p>
                <button onClick={() => router.push('/hrms/payment')} className={`w-full rounded-2xl h-12 font-bold transition-all duration-300 hover:scale-105 ${
                  plan.highlighted ? 'bg-white text-[#870d23] hover:bg-gray-100 shadow-lg' : 'bg-gradient-to-br from-[#870d23] to-[#a01129] text-white hover:shadow-lg'
                }`}>Get Started</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PlayStore Section */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 lg:p-12 shadow-[8px_8px_16px_#6b0a1c,-8px_-8px_16px_#a91129] bg-gradient-to-br from-[#870d23] to-[#a01129]">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="block pb-10 pr-16 sm:pb-12 sm:pr-[88px] lg:pb-14 lg:pr-24">
                <div className="relative max-w-[460px] mx-auto w-full">
                  {/* Main box filled completely by the image */}
                  <div className="relative z-10 w-full aspect-square rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                    <img
                      src="/assets/hrms-payroll-software-in-chennai.webp"
                      alt="Fueldigi HRMS Mobile App"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  {/* Bottom-right overlay image: 50% inside, 50% outside */}
                  <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-20 w-32 sm:w-44 lg:w-48 rounded-2xl overflow-hidden border-2 border-white/80 shadow-[0_14px_35px_rgba(0,0,0,0.35)] bg-[#5e0817] transform hover:scale-105 transition-transform duration-300">
                    <img
                      src="/assets/hr-software-in-chennai.webp"
                      alt="Fueldigi HRMS & Payroll"
                      className="w-full h-auto block object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="text-white">
                <span className="text-white text-xs sm:text-sm uppercase tracking-widest animate-pulse">Mobile App</span>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6">Now Available on Google Play</p>
                <p className="text-base sm:text-lg mb-2 leading-relaxed">
                  We officially launched our HRMS mobile application in the Google Play Store and have already received positive feedback from early users with an average rating of 4.1+ stars.
                </p>
                <p className="text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                  Employees can easily manage Attendance, leave, salary, and payslips directly from their mobile devices.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8">
                                  {/* Download Buttons Row */}
                                  <div className="inline-flex items-center gap-2 rounded-xl p-3 bg-white" style={{border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 2px 12px rgba(66,133,244,0.15)'}}>
                                    {/* Google Play - Left */}
                                    <a
                                      href="https://play.google.com/store/apps/details?id=com.fdm2025.attendancehrsystem&hl=en_IN"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="group relative flex items-center gap-2 text-white pl-2.5 pr-3.5 py-2 rounded-lg hover:scale-105 transition-all duration-300 shadow-md overflow-hidden"
                                      style={{background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'}}
                                    >
                                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background: 'linear-gradient(135deg, #EA433530, #4285F430, #34A85330, #FBBC0430)'}} />
                                      <svg className="w-5 h-5 flex-shrink-0 relative z-10" viewBox="0 0 24 24" fill="none">
                                        <path d="M3.18 23.76a2 2 0 0 0 2.08-.22l12.2-7.06-2.88-2.88L3.18 23.76z" fill="#EA4335"/>
                                        <path d="M20.82 9.6A2 2 0 0 0 20 8l-2.54-1.46-3.2 3.2 3.2 3.2L20 11.48a2 2 0 0 0 .82-1.88z" fill="#FBBC04"/>
                                        <path d="M3.18.24C2.74.5 2.5 1 2.5 1.6v20.8c0 .6.24 1.1.68 1.36l.1.06 11.66-11.66v-.28L3.18.24z" fill="#4285F4"/>
                                        <path d="M14.94 12.12l3.32-3.32-12.2-7.06a2 2 0 0 0-2.08-.22l11.96 10.6z" fill="#34A853"/>
                                      </svg>
                                      <div className="relative z-10 leading-tight">
                                        <p className="text-xs font-bold">Android</p>
                                      </div>
                                    </a>
                
                                    {/* Center Label */}
                                    <div className="text-center px-1">
                                      <p className="text-[8px] text-black font-bold uppercase tracking-widest leading-none mb-0.5">Available on</p>
                                      <p className="text-[12px] font-bold text-black leading-tight whitespace-nowrap">Get it on Store</p>
                                    </div>
                
                                    {/* App Store - Right */}
                                    <a
                                      href="https://apps.apple.com/us/app/fueldigi-hrms-payroll/id6765691587"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="group relative flex items-center gap-2 bg-black text-white pl-2.5 pr-3.5 py-2 rounded-lg hover:scale-105 transition-all duration-300 shadow-md overflow-hidden"
                                    >
                                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                      <svg className="w-5 h-5 flex-shrink-0 relative z-10" viewBox="0 0 24 24" fill="white">
                                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                                      </svg>
                                      <div className="relative z-10 leading-tight">
                                        <p className="text-xs font-bold">iOS</p>
                                      </div>
                                    </a>
                                  </div>
                                  <div className="bg-white/10 rounded-2xl p-3 sm:p-4 lg:p-5 inline-flex items-center gap-2 sm:gap-3 lg:gap-4 transition-all duration-300">
                                    <div className="flex">
                                      {[1, 2, 3, 4].map(i => <Star key={i} className="w-3 sm:w-4 lg:w-5 h-3 sm:h-4 lg:h-5 text-amber-400 fill-amber-400 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
                                      <Star className="w-3 sm:w-4 lg:w-5 h-3 sm:h-4 lg:h-5 text-amber-400 fill-amber-400/40" />
                                    </div>
                                    <span className="text-white font-bold text-sm sm:text-base lg:text-lg">4.8+</span>
                                    <span className="text-white text-xs sm:text-sm">Reviews</span>
                                  </div>
                                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
     <section className="py-10 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h5 className="text-2xl lg:text-3xl font-bold mb-6 text-primary">
              Frequently Asked Questions
            </h5>
          </div>

          <div className="max-w-4xl mx-auto" data-aos="fade-up">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-2xl neumorphic px-6">
                  <AccordionTrigger className="text-left text-lg font-semibold text-gray-900 hover:text-brand-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-black">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#870d23] via-[#a01129] to-[#6b0a1c]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6TTAgMTZjMC02LjYyNyA1LjM3My0xMiAxMi0xMnMxMiA1LjM3MyAxMiAxMi01LjM3MyAxMi0xMiAxMlMwIDIyLjYyNyAwIDE2eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        </div>
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full absolute top-0 left-0">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0Z" fill="white" />
        </svg>
        <div className="container mx-auto px-4 relative z-10 mt-12">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-8">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Live in 24 hours — simple and easy setup</span>
                </div>
              </div>
            </div>
            <p className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">Experience Our HRMS with a Free Trial</p>
            <p className="text-xl lg:text-2xl text-white/90 mb-12 leading-relaxed">Discover how it fits your business needs</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => window.open('https://play.google.com/store/apps/details?id=com.fdm2025.attendancehrsystem', '_blank')} className="group bg-white hover:bg-gray-100 text-[#870d23] font-bold py-5 px-10 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-white/30 flex items-center gap-3">
                <span className="text-lg">Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="bg-transparent border-2 border-white hover:bg-white hover:text-[#870d23] text-white font-bold py-5 px-10 rounded-2xl transition-all duration-300 transform hover:scale-105 text-lg">Book Demo</button>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-lg mx-auto">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 flex flex-col items-center hover:bg-white/20 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 cursor-default">
                <Rocket className="w-6 h-6 text-white mb-1.5 animate-bounce" style={{ animationDuration: '2s' }} />
                <p className="text-white/80 text-sm">Quick Setup</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 flex flex-col items-center hover:bg-white/20 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 cursor-default">
                <Shield className="w-6 h-6 text-white mb-1.5 animate-pulse" style={{ animationDuration: '2s' }} />
                <p className="text-white/80 text-sm">Secure Platform</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 flex flex-col items-center hover:bg-white/20 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 cursor-default">
                <Phone className="w-6 h-6 text-white mb-1.5 animate-bounce" style={{ animationDuration: '2.5s' }} />
                <p className="text-white/80 text-sm">24/7 Support</p>
              </div>
            </div>
             <div className="mt-8 flex items-center justify-center gap-4 text-white/80 text-sm">
              <a href="/hrms/privacy-policy" className="font-bold hover:text-white transition-colors duration-300">Privacy Policy</a>
              <span>|</span>
              <a href="/hrms/deletion-policy" className="font-bold hover:text-white transition-colors duration-300">Delete Policy</a>
            </div>
          </div>
        </div>
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full absolute bottom-0 left-0">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#870d23" />
        </svg>
      </section>
     
    </div>
  )
}