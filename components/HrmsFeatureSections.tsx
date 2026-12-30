'use client'

import { useState } from 'react'
import {
  Briefcase,
  GraduationCap,
  UserCheck,
  FolderOpen,
  UserPlus,
  MessageSquareWarning,
  Clock,
  FileEdit,
  CalendarDays,
  MapPin,
  Fingerprint,
  Home,
  CalendarOff,
  Wallet,
  Receipt,
  SlidersHorizontal,
  CreditCard,
  Users,
  FolderKanban,
  Video,
  Building2,
  ShieldCheck,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from 'lucide-react'

interface FeatureItem {
  id: string
  title: string
  icon: React.ReactNode
  paragraphs: string[]
  bullets?: string[]
  image?: string
}

interface FeatureSection {
  id: string
  number: string
  title: string
  badge: string
  icon: React.ReactNode
  features: FeatureItem[]
}

const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: 'talent-management',
    number: '01',
    title: 'Talent Management',
    badge: 'Hire & Develop',
    icon: <Briefcase className="w-4 h-4" />,
    features: [
      {
        id: 'recruitment-management',
        title: 'Recruitment Management',
        icon: <Briefcase className="w-5 h-5" />,
        paragraphs: [
          'Openings as well as all relevant information about the candidates are placed together in a common workplace. Recruiters and managers can easily track the applicant stage in the hiring process.',
          'Having a defined process ensures that no good applicant is left in long periods of silence or asked repeatedly the same question. Profiles can be compared; decisions and plans can be made.',
        ],
        bullets: [
          'Track Interview process',
          'Store candidate details',
          'Send offer letter',
          'Quick onboarding',
        ],
      },
      {
        id: 'learning-management-system',
        title: 'Learning Management System (LMS)',
        icon: <GraduationCap className="w-5 h-5" />,
        paragraphs: [
          'The LMS allows your company to have one place from which you can distribute your training materials and monitor the progress of employee development. Employees can access the lessons using the system.',
          'This way, training is done consistently for new and seasoned employees alike. The management can track the process of learning and identify employee skill progress.',
        ],
        bullets: [
          'Organize Programs',
          'Conduct Sessions',
          'Allocate budgets',
          'Give assessments to employees.',
        ],
      },
    ],
  },
  {
    id: 'employee-management',
    number: '02',
    title: 'Employee Management',
    badge: 'Lifecycle & Records',
    icon: <UserCheck className="w-4 h-4" />,
    features: [
      {
        id: 'employee-self-service-portal',
        title: 'Employee Self-Service Portal',
        icon: <UserCheck className="w-5 h-5" />,
        paragraphs: [
          'Give each employee one personal place where all information needed by him/her can be found. Attendance, leaves, salaries, and payslips are all there, either on websites or via the mobile application.',
          'The HR department saves time since all simple queries are answered automatically. The employees register attendance, request leave, and monitor their balances from one single screen. Each individual has access only to his/her personal information, which is both reliable and confidential.',
        ],
      },
      {
        id: 'employee-document-management',
        title: 'Employee Document Management',
        icon: <FolderOpen className="w-5 h-5" />,
        paragraphs: [
          'Every crucial record of employees must be in one centralized location. Personal ID proofs, certificates, and letters are all associated with relevant profiles. Thus, HR personnel do not have to sift through piles of folders or emails.',
        ],
        bullets: [
          'Centralized document upload',
          'Documents connected to relevant profiles',
          'Secure Document Transmission',
          'Control over confidential records',
        ],
      },
      {
        id: 'onboarding-offboarding',
        title: 'Onboarding & Offboarding',
        icon: <UserPlus className="w-5 h-5" />,
        paragraphs: [
          'A good start begins with a process. The onboarding procedure involves gathering information about employees, documentation, and their role before starting work. New hires get settled faster, and HR follows the same procedure for everyone.',
          'The exit process should follow the same sequence. Offboarding management keeps track of all active exits as well as past ones, with settings that suit your business.',
        ],
        bullets: [
          'Create an offboarding case.',
          'Offboarding History',
          'Offboarding settings',
        ],
      },
      {
        id: 'complaints',
        title: 'Complaints',
        icon: <MessageSquareWarning className="w-5 h-5" />,
        paragraphs: [
          'Employees can make complaints either by name or anonymously. There is a designated manager who evaluates every complaint submitted, which means that all sensitive issues go through a process rather than being discussed casually.',
          'All the complaints are categorized as pending, under investigation, or solved, which allows for tracking their status. Complaints can be processed more objectively, while employees understand that their opinion counts.',
        ],
      },
    ],
  },
  {
    id: 'attendance-leave',
    number: '03',
    title: 'Attendance & Leave Management',
    badge: 'Time & Presence',
    icon: <Clock className="w-4 h-4" />,
    features: [
      {
        id: 'employee-attendance-management',
        title: 'Employee Attendance Management',
        icon: <Clock className="w-5 h-5" />,
        image: '/assets/hrms-attendance-management.webp',
        paragraphs: [
          'Both fair compensation and proper planning require accurate attendance. The system monitors the daily activities of office, telecommuting, and field employees, allowing managers to have a consolidated view of their attendance.',
        ],
        bullets: [
          'Personal attendance records',
          'Date-based entries along with late entry and early departure status',
          'Month-based filter',
          'Track average working hours',
          'Accurate time calculation',
        ],
      },
      {
        id: 'attendance-regularization',
        title: 'Attendance Regularization',
        icon: <FileEdit className="w-5 h-5" />,
        paragraphs: [
          'Sometimes employees might miss punches, even when teams are functioning properly. With attendance tracking, the employee gets a chance to seek an amendment in case there is any inaccurate or incomplete information, and all these requests have reasons behind them.',
          'Through a proper procedure, amendments will be made to serve the interests of both the employees and the company. Inaccurate verbal advice and random messages are no longer the ones that determine what ends up in the report.',
        ],
        bullets: [
          'Raise attendance regularization',
          'No missing check in /check out',
          'Manager or HR approval',
          'Track the regularization',
        ],
      },
      {
        id: 'leave-management',
        title: 'Leave Management',
        icon: <CalendarDays className="w-5 h-5" />,
        paragraphs: [
          'Time off should be easy to schedule. Employees can apply for it through the web as well as the mobile app and also track each application while managers approve or reject them based on leave history.',
        ],
        bullets: [
          'Applications with leave type, dates, and reason.',
          'Pending, approved, and rejected request views.',
          'Leave balance tracking.',
          'Previous leave history.',
        ],
      },
      {
        id: 'location-based-check-in',
        title: 'Location-Based Check-In & Check-Out',
        icon: <MapPin className="w-5 h-5" />,
        paragraphs: [
          'The process of location-based check-in and check-out will help to register the employee’s location when he checks in. Geofences are defined both for the organization and for each individual branch.',
          'For organizations that have a number of branches, it is possible to set different boundaries for each address without imposing one rule for all teams. It will be possible to register several check-ins for field workers.',
        ],
      },
      {
        id: 'biometric-integration',
        title: 'Biometric Integration',
        icon: <Fingerprint className="w-5 h-5" />,
        paragraphs: [
          'Integration of biometrics involves linking attendance systems with the HRMS system; therefore, all punch data goes into the same system. Every piece of information is linked to an individual whose identity has been confirmed; hence, no one will clock in for another person.',
          'All data is imported automatically; therefore, there is no need to copy down data manually. There will be only one set of data for office staff that HR will have access to at the end of the month.',
        ],
        bullets: [
          'ADMS-based workflow.',
          'Accurate time.',
          'Immediate push to server.',
          'The organization may configure multiple biometric machines.',
        ],
      },
      {
        id: 'work-from-home',
        title: 'Work From Home',
        icon: <Home className="w-5 h-5" />,
        paragraphs: [
          'Staff members ask for remote days by picking dates and stating reasons for them. Managers can also set up remote work for some people or the entire company. Thus, each remote day is always clear and available.',
          'The setup is flexible for different positions, projects, and requirements. Attendance is centralized, and managers can track all work arrangements.',
        ],
      },
      {
        id: 'week-off-configuration',
        title: 'Week-Off Configuration',
        icon: <CalendarOff className="w-5 h-5" />,
        paragraphs: [
          'The rest days may vary depending on the organization or country. Administrators determine rest-day dates based on their schedule.',
        ],
        bullets: [
          'Flexible weekly off days.',
          'Synchronized with organizational schedules.',
          'Easy way to calculate attendance.',
          'Better workforce planning',
        ],
      },
    ],
  },
  {
    id: 'finance-management',
    number: '04',
    title: 'Finance Management',
    badge: 'Payroll & Expenses',
    icon: <Wallet className="w-4 h-4" />,
    features: [
      {
        id: 'payroll-salary-management',
        title: 'Payroll & Salary Management',
        icon: <Wallet className="w-5 h-5" />,
        paragraphs: [
          'In payroll, all employee pay-related information is centralized in one database. HR and finance departments have improved accuracy when calculating salaries and reduced the time spent reconciling spreadsheets.',
          'A well-defined cycle lets teams review calculations before salaries are distributed and identify gaps early. On the payroll dashboard, the cycle for each month is represented in one dashboard. The team chooses the month and then checks the totals as well as individual entries before processing the payroll cycle.',
        ],
      },
      {
        id: 'salary-payslip',
        title: 'Salary & Payslip',
        icon: <Receipt className="w-5 h-5" />,
        paragraphs: [
          'The employees get to know their earnings without any inquiry. Their salaries and payslips are available in their account for use when the records are needed.',
        ],
        bullets: [
          'Personal salary review.',
          'Salary history.',
          'Status displayed until salary processing.',
          'Employees can download their own payslips.',
        ],
      },
      {
        id: 'salary-policy-configuration',
        title: 'Salary Policy Configuration',
        icon: <SlidersHorizontal className="w-5 h-5" />,
        paragraphs: [
          'There is no single organization that pays its employees in the same way. Set up your own salary structure and pay policies, and then apply them consistently in payroll.',
        ],
        bullets: [
          'Custom salary structure.',
          'Defined earnings and deductions.',
          'PF, ESI configurations.',
          'Flexible policy changes.',
        ],
      },
      {
        id: 'office-expenses-management',
        title: 'Office Expenses Management',
        icon: <CreditCard className="w-5 h-5" />,
        paragraphs: [
          'Office expenses build up faster than you think. Handling them in a single place gives you a record that is easier to analyze.',
        ],
        bullets: [
          'Central recording of expenses.',
          'Systematic record of expenses.',
          'Easier analysis of office expenses.',
          'Visibility of the budget.',
          'Track the expenses.',
          'Month-based expense tracking.',
        ],
      },
    ],
  },
  {
    id: 'team-work-management',
    number: '05',
    title: 'Team & Work Management',
    badge: 'Collaboration & Output',
    icon: <Users className="w-4 h-4" />,
    features: [
      {
        id: 'team-management',
        title: 'Team Management',
        icon: <Users className="w-5 h-5" />,
        paragraphs: [
          'Good teams require proper structure. Structure your team members; a single path for approvals and accountability is never in question.',
        ],
        bullets: [
          'Creation of teams and groups.',
          'Assignment of team leads.',
          'Proper reporting structure.',
          'Easy updating of team members.',
        ],
      },
      {
        id: 'projects-task-tracking',
        title: 'Projects & Task Tracking',
        icon: <FolderKanban className="w-5 h-5" />,
        paragraphs: [
          'Make plans concrete and accountable. Managers allocate tasks and track progress, while employees see what is expected of them.',
        ],
        bullets: [
          'Projects and workspaces.',
          'Project search.',
          'Task view for team members.',
        ],
      },
      {
        id: 'meeting-management',
        title: 'Meeting Management',
        icon: <Video className="w-5 h-5" />,
        paragraphs: [
          'The meeting management option distinguishes between upcoming and previous meetings in one place. It easily enables individuals to distinguish what is ahead and what has occurred.',
        ],
        bullets: ['Upcoming meetings', 'Previous meetings'],
      },
    ],
  },
  {
    id: 'organization-management',
    number: '06',
    title: 'Organization Management',
    badge: 'Multi-Branch Governance',
    icon: <Building2 className="w-4 h-4" />,
    features: [
      {
        id: 'branch-monitoring',
        title: 'Branch Monitoring',
        icon: <Building2 className="w-5 h-5" />,
        paragraphs: [
          'It provides a single view for management to monitor branches, employees, and attendance at all the facilities. They can be able to make comparisons and raise alarms without making the collection of reports by phone or email.',
          'The different facilities have their own staff details and attendance tracking. The branch-wise information takes care of all these differences while maintaining the uniformity in standards for the company.',
        ],
      },
      {
        id: 'company-role-based-access',
        title: 'Company Role-Based Access',
        icon: <ShieldCheck className="w-5 h-5" />,
        paragraphs: [
          'Permissions are assigned based on the duties of each individual, and hence, salary information and personal papers are protected from being viewed unnecessarily.',
        ],
        bullets: [
          'Employee, HR, and Manager roles.',
          'Permission-based access.',
          'Safeguarding of sensitive information.',
          'Role assignment is easy.',
        ],
      },
    ],
  },
]

export default function HrmsFeatureSections() {
  // Default: all 6 section headings shown collapsed on the left; first feature (Recruitment Management) shown on the right
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>(null)
  const [selectedSectionId, setSelectedSectionId] = useState<string>(FEATURE_SECTIONS[0].id)
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>(
    FEATURE_SECTIONS[0].features[0].id
  )

  const activeSection =
    FEATURE_SECTIONS.find((s) => s.id === selectedSectionId) ?? FEATURE_SECTIONS[0]
  const activeFeatureIdx = Math.max(
    0,
    activeSection.features.findIndex((f) => f.id === selectedFeatureId)
  )
  const activeFeature = activeSection.features[activeFeatureIdx] ?? activeSection.features[0]

  const prevFeature = activeFeatureIdx > 0 ? activeSection.features[activeFeatureIdx - 1] : null
  const nextFeature =
    activeFeatureIdx < activeSection.features.length - 1
      ? activeSection.features[activeFeatureIdx + 1]
      : null

  const handleSectionClick = (section: FeatureSection) => {
    const isCurrentlyOpen = expandedSectionId === section.id
    if (isCurrentlyOpen) {
      setExpandedSectionId(null)
      return
    }
    setExpandedSectionId(section.id)
    setSelectedSectionId(section.id)
    setSelectedFeatureId(section.features[0].id)
  }

  const handleFeatureClick = (sectionId: string, featureId: string) => {
    setSelectedSectionId(sectionId)
    setSelectedFeatureId(featureId)
  }

  return (
    <section className="py-16 lg:py-20 bg-white border-t border-gray-100 relative overflow-hidden">
      {/* Subtle decorative dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(135, 13, 35, 0.14) 1.25px, transparent 1.25px)',
          backgroundSize: '34px 34px',
        }}
      />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Intro Heading (matches other FuelDigi pages) */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <h3 className="text-3xl lg:text-4xl font-bold text-[#870d23] mb-4">
            Features Built for Modern HR
          </h3>
          <p className="text-base lg:text-lg text-black leading-relaxed">
            Everything you need to manage employees, time, recruitment, learning, and pay, all in one smart platform.
          </p>
        </div>

        {/* Overlapping Split Layout matching Reference Design */}
        <div className="relative">
          {/* Desktop Big Soft-Pink Right Backdrop (sits behind the right half of the left card) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 bottom-0 right-0 left-[22%] rounded-[2rem] bg-gradient-to-br from-[#ffe5ea] via-[#ffeff2] to-[#fff5f7] border border-[#870d23]/10 shadow-[0_18px_50px_rgba(135,13,35,0.06)]"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-0 items-start">
            {/* LEFT FLOATING WHITE BOX: 6 Sections Accordion */}
            <div className="lg:col-span-4 lg:py-10 relative">
              {/* Soft rose offset frame behind the white box (mirrors screenshot) */}
              <div
                aria-hidden="true"
                className="absolute -left-2 top-3 -bottom-2 right-3 lg:-left-3 lg:top-12 lg:bottom-7 lg:right-3 rounded-3xl bg-[#f5a9b6]/60 pointer-events-none"
              />
              <div className="relative bg-white rounded-3xl border border-[#870d23]/15 shadow-[0_20px_50px_rgba(15,23,42,0.10)] p-4 sm:p-5 transition-all duration-300">
                <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-gray-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#870d23]">
                    HRMS Modules
                  </span>
                  <span className="text-xs font-medium text-gray-600">
                    {FEATURE_SECTIONS.length} Sections
                  </span>
                </div>

                <div className="space-y-2" role="region" aria-label="HRMS feature modules">
                  {FEATURE_SECTIONS.map((section) => {
                    const isExpanded = expandedSectionId === section.id
                    const isActiveSection = selectedSectionId === section.id

                    return (
                      <div
                        key={section.id}
                        className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                          isExpanded
                            ? 'border-[#870d23]/30 bg-[#fff7f8] shadow-sm'
                            : isActiveSection
                            ? 'border-[#870d23]/25 bg-rose-50/40'
                            : 'border-gray-100 bg-gray-50/70 hover:border-[#870d23]/25 hover:bg-rose-50/30'
                        }`}
                      >
                        {/* Section Heading Button */}
                        <button
                          type="button"
                          onClick={() => handleSectionClick(section)}
                          aria-expanded={isExpanded}
                          aria-controls={`submenu-${section.id}`}
                          className="w-full flex items-center justify-between gap-2.5 px-3.5 py-3 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                                isExpanded || isActiveSection
                                  ? 'bg-[#870d23] text-white shadow-sm'
                                  : 'bg-white text-[#870d23] border border-[#870d23]/15'
                              }`}
                            >
                              {section.icon}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-[11px] font-medium text-gray-500 leading-none mb-0.5">
                                Section {section.number}
                              </span>
                              <span
                                className={`block text-sm font-bold leading-snug ${
                                  isExpanded || isActiveSection
                                    ? 'text-[#870d23]'
                                    : 'text-gray-900'
                                }`}
                              >
                                {section.title}
                              </span>
                            </div>
                          </div>

                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                              isExpanded
                                ? 'rotate-180 text-[#870d23]'
                                : 'text-gray-400'
                            }`}
                          />
                        </button>

                        {/* Smooth Expandable Sub-headings */}
                        <div
                          id={`submenu-${section.id}`}
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                            isExpanded
                              ? 'grid-rows-[1fr] opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <ul className="px-3 pb-3 pt-1 space-y-1 border-t border-[#870d23]/10">
                              {section.features.map((feature) => {
                                const isSelected =
                                  selectedSectionId === section.id &&
                                  selectedFeatureId === feature.id

                                return (
                                  <li key={feature.id}>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleFeatureClick(section.id, feature.id)
                                      }
                                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                                        isSelected
                                          ? 'bg-[#870d23] text-white shadow-sm'
                                          : 'text-black hover:bg-white hover:text-[#870d23]'
                                      }`}
                                    >
                                      <ChevronsRight
                                        className={`w-3.5 h-3.5 shrink-0 ${
                                          isSelected
                                            ? 'text-[#ffcf3e]'
                                            : 'text-[#870d23]'
                                        }`}
                                      />
                                      <span className="leading-snug">
                                        {feature.title}
                                      </span>
                                    </button>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT BIG PANEL: Selected Sub-heading Content */}
            <div className="lg:col-span-8 rounded-[2rem] lg:rounded-none bg-gradient-to-br from-[#ffe5ea] via-[#ffeff2] to-[#fff5f7] lg:bg-none border border-[#870d23]/10 lg:border-0 p-6 sm:p-9 lg:py-14 lg:pl-14 lg:pr-12 min-h-[420px] lg:min-h-[500px] flex flex-col justify-between">
              <div
                key={`${activeSection.id}-${activeFeature.id}`}
                className="animate-fade-in"
              >
                {/* Section Badge (matches other FuelDigi pages) */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-block bg-[#870d23] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                    {activeSection.title}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#870d23]">
                    {activeSection.badge}
                  </span>
                </div>

                {/* Feature Title (matches About/Product headings across site) */}
                <p className="text-2xl lg:text-3xl font-bold text-[#870d23] mb-4 leading-tight">
                  {activeFeature.title}
                </p>

                {/* Description Paragraphs (matches text-black leading-relaxed text-justify format) */}
                <div className="space-y-4 text-black text-base leading-relaxed text-justify max-w-3xl">
                  {activeFeature.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Feature Image (if provided, e.g., Employee Attendance Management) */}
                {/* {activeFeature.image && (
                  <div className="mt-6 rounded-2xl overflow-hidden border border-[#870d23]/15 bg-white shadow-md max-w-xl">
                    <img
                      src={activeFeature.image}
                      alt={activeFeature.title}
                      className="w-full h-52 sm:h-60 object-cover"
                    />
                  </div>
                )} */}

                {/* Highlight Bullet List (matches other FuelDigi pages) */}
                {activeFeature.bullets && activeFeature.bullets.length > 0 && (
                  <ul className="mt-6 space-y-2.5 max-w-3xl">
                    {activeFeature.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base leading-relaxed"
                      >
                        <ChevronsRight className="w-4 h-4 text-[#870d23] shrink-0 mt-1.5" />
                        <span className="text-black font-medium">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Compact Bottom Navigation within Selected Section */}
              <div className="mt-10 pt-5 border-t border-[#870d23]/15 flex items-center justify-between gap-3">
                {prevFeature ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleFeatureClick(activeSection.id, prevFeature.id)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#870d23] text-gray-900 hover:text-white border border-[#870d23]/20 text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline truncate max-w-[180px]">
                      {prevFeature.title}
                    </span>
                    <span className="sm:hidden">Prev</span>
                  </button>
                ) : (
                  <div />
                )}

                <span className="text-xs font-semibold uppercase tracking-wider text-[#870d23]">
                  {activeFeatureIdx + 1} / {activeSection.features.length} in{' '}
                  {activeSection.number}
                </span>

                {nextFeature ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleFeatureClick(activeSection.id, nextFeature.id)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#870d23] hover:bg-[#6b0a1c] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    <span className="hidden sm:inline truncate max-w-[180px]">
                      {nextFeature.title}
                    </span>
                    <span className="sm:hidden">Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
