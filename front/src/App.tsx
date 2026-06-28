// src/App.tsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProtectedRoute from './components/templates/InstructorProtectedRoute';
import AdminProtectedRoute from './components/templates/AdminProtectedRoute';
import StudentProtectedRoute from './components/templates/StudentProtectedRoute';
import NotFoundPage from './pages/NotFoundPage';

// --- Lazy Loading للأقسام ---
const PaymentFailed = lazy(() => import('./components/templates/PaymentFailed'));
const PaymentSuccess = lazy(() => import('./components/templates/PaymentSuccess'));
const StudentTemplate = lazy(() => import('./components/templates/StudentTemplate'));
const PlanPage = lazy(() => import('./pages/PlanPage'));
const Home = lazy(() => import('./pages/Home'));
const Registration = lazy(() => import('./pages/Registeration'));
const Login = lazy(() => import('./pages/Login'));
const AIConsultation = lazy(() => import('./pages/AIConsultation'));
const Instructors = lazy(() => import('./pages/Instructors'));
const InstructorDashboard = lazy(() => import('./pages/InstructorDashboard'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const StudentRegister = lazy(() => import('./pages/StudentRegister'));
const InstructorRegister = lazy(() => import('./pages/InstructorRegister'));
const VerifyOtp = lazy(() => import('./pages/VerifyOtp'));
const VerifyResetCode = lazy(() => import('./pages/VerifyResetCode'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));
const CoursePage = lazy(() => import('./pages/CoursePage'));
const WaitingApproval = lazy(() => import('./pages/WaitingApproval'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const MufadalaApply = lazy(() => import('./pages/MufadalaApply'));
const InstructorProfile = lazy(() => import('./pages/InstructorProfile'));
const About = lazy(() => import('./pages/About'));
const FAQ = lazy(() => import('./pages/FAQ'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse'));
const Support = lazy(() => import('./pages/Support'));
// ... داخل مكون الـ Routes
const PageLoader = () => (
  <div className="h-screen w-full flex flex-col items-center justify-center bg-[#F4F7F6]">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full mb-4"
    />
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
      className="text-[#0047AB] font-bold text-sm tracking-widest"
    >
      ...يتم التحميل
    </motion.p>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Suspense fallback={<PageLoader />}><StudentTemplate /></Suspense>,
    children: [{
      index: true,
      element: <Home />
    },

    {
      path: "instructors",
      element: <Suspense fallback={<PageLoader />}><Instructors /></Suspense>,
    }, {
      path: "instructors/:id",
      element: <Suspense fallback={<PageLoader />}><InstructorProfile /></Suspense>,
    },
      {
        path: "courses",
        element: <Suspense fallback={<PageLoader />}><CoursePage /></Suspense>,
      },
    {
      path: '/mufadala',
      element: <StudentProtectedRoute>
        <Suspense fallback={<PageLoader />}><MufadalaApply />
        </Suspense>,
      </StudentProtectedRoute>


    },
     
      {
        path: '/about',
        element: (
          <Suspense fallback={<PageLoader />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: '/faq',
        element: (
          <Suspense fallback={<PageLoader />}>
            <FAQ />
          </Suspense>
        ),
      },
      {
        path: '/privacy-policy',
        element: (
          <Suspense fallback={<PageLoader />}>
            <PrivacyPolicy />
          </Suspense>
        ),
      },
      {
        path: '/terms',
        element: (
          <Suspense fallback={<PageLoader />}>
            <TermsOfUse />
          </Suspense>
        ),
      },
      {
        path: '/support',
        element: (
          <Suspense fallback={<PageLoader />}>
            <Support />
          </Suspense>
        ),
      },
    {
      path: 'plans',
      element:
        <Suspense fallback={<PageLoader />}><PlanPage />
        </Suspense>,

    },
    {
      path: 'payment-success',
      element:
        <Suspense fallback={<PageLoader />}><PaymentSuccess />
        </Suspense>,

    },
    {
      path: "payment-failed",
      element:
        <StudentProtectedRoute>
          <Suspense fallback={<PageLoader />}><PaymentFailed />
          </Suspense>,
        </StudentProtectedRoute>
    },
    {
      path: "/student-dashboard",
      element:
        <StudentProtectedRoute>
          <Suspense fallback={<PageLoader />}><StudentDashboard />
          </Suspense>,
        </StudentProtectedRoute>
    },
    ]
  },
  {
    path: "/registration",
    element: <Suspense fallback={<PageLoader />}><Registration /></Suspense>,
  },
  {
    path: "/login",
    element: <Suspense fallback={<PageLoader />}><Login /></Suspense>,
  },
  {
    path: "/projects",
    element: <Suspense fallback={<PageLoader />}><AIConsultation /></Suspense>,
  },
  {
    path: "/instructor-dashboard",
    element:
      <ProtectedRoute>
        <Suspense fallback={<PageLoader />}><InstructorDashboard />
        </Suspense>,
      </ProtectedRoute>
  },
  {
    path: "/admin-panel",
    element:
      <AdminProtectedRoute>
        <Suspense fallback={<PageLoader />}><AdminDashboard />
        </Suspense>,
      </AdminProtectedRoute>
  },
  {
    path: "/register",
    element: <Suspense fallback={<PageLoader />}><StudentRegister /></Suspense>,
  },
  {
    path: "/instructor-register",
    element: <Suspense fallback={<PageLoader />}><InstructorRegister /></Suspense>,
  },
  {
    path: "/verify-otp",
    element: <Suspense fallback={<PageLoader />}><VerifyOtp /></Suspense>,
  },

  {
    path: "/forgot-password",
    element: <Suspense fallback={<PageLoader />}><ForgotPassword /></Suspense>,
  },
  {
    path: "/reset-password",
    element: <Suspense fallback={<PageLoader />}><ResetPassword /></Suspense>,
  },
  {
    path: "/verify-reset-code",
    element: <Suspense fallback={<PageLoader />}><VerifyResetCode /></Suspense>,
  },
  {
    path: "/waiting-approval",
    element:
      <Suspense fallback={<PageLoader />}>
        <WaitingApproval />
      </Suspense>,
  },
  {
    path: "/contact",
    element:
      <Suspense fallback={<PageLoader />}>
        <ContactPage />
      </Suspense>,
  }, {
    path: '*',
    element: <Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>,
  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;