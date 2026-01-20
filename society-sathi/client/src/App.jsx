import React, { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import AdminProtected from './components/admin/AdminProtected'
import { ErrorBoundary } from 'react-error-boundary'
import SocietyDashboard from './components/common/SocietyDashboard'


const Home = lazy(() => import("./pages/Home"))

/* ------------------------ Admin Routes ----------------------------*/
const AdminLoginForm = lazy(() => import('./components/admin/AdminLoginForm'))
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'))
const SocietyDetails = lazy(() => import('./components/admin/SocietyDetails'))

/* ------------------------ Secretary Routes ----------------------------*/
const SecretaryRegisterForm = lazy(() => import("./components/secretary/SecretaryRegisterForm"))
const SecretaryLoginForm = lazy(() => import("./components/secretary/SecretaryLoginForm"))
const SecretaryProtected = lazy(() => import('./components/secretary/SecretaryProtected'))
const SecretaryDashboard = lazy(() => import("./components/secretary/SecretaryDashboard"))
const GetResidents = lazy(() => import('./components/secretary/GetResidents'))
const CreateMaintenance = lazy(() => import('./components/secretary/CreateMaintenance'))
const GetMaintenance = lazy(() => import('./components/secretary/GetMaintenance'))
const GetPayment = lazy(() => import('./components/secretary/GetPayment'))
const AddEvent = lazy(() => import('./components/secretary/AddEvent'))
const GetEvent = lazy(() => import('./components/secretary/GetEvent'))

/* ------------------------ Residential Routes ----------------------------*/
const ResidentialRegisterForm = lazy(() => import('./components/secretary/ResidentRegisterForm'))
const ResidentialLoginForm = lazy(() => import('./components/residential/ResidentialLoginForm'))
const ResidentialProtected = lazy(() => import('./components/residential/ResidentialProtected'))
const ResidentialDashboard = lazy(() => import('./components/residential/ResidentialDashboard'))
const PayMaintenance = lazy(() => import('./components/residential/PayMaintenance'))
const PaymentHistory = lazy(() => import('./components/residential/PaymentHistory'))
const FlatDetails = lazy(() => import('./components/residential/FlatDetails'))

/* ------------------------ Security Guard Routes ----------------------------*/
const GuardRegisterForm = lazy(() => import('./components/secretary/GuardRegisterForm'))
const SecurityGuardLoginForm = lazy(() => import('./components/security-guard/SecurityGuardLoginForm'))
const GuardProtected = lazy(() => import('./components/security-guard/GuardProtected'))
const SecurityGuardDashboard = lazy(() => import('./components/security-guard/SecurityGuardDashboard'))
const AddGuestInformation = lazy(() => import('./components/security-guard/AddGuestInformation'))
const GetAllResidential = lazy(() => import('./components/security-guard/GetAllResidential'))


const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return <>
    <h1>{error.message}</h1>
    <button onClick={resetErrorBoundary}>Retry</button>
  </>
}


const App = () => {

  const location = useLocation()
  const Fallback = () => <h1>Loading...</h1>

  const PUBLIC_ROUTES = [
    { path: "/admin-login", element: <AdminLoginForm /> },
    { path: "/secretary-register", element: <SecretaryRegisterForm /> },
    { path: "/secretary-login", element: <SecretaryLoginForm /> },
    { path: "/residential-register", element: <ResidentialRegisterForm /> },
    { path: "/residential-login", element: <ResidentialLoginForm /> },
    { path: "/guard-register", element: <GuardRegisterForm /> },
    { path: "/guard-login", element: <SecurityGuardLoginForm /> },
  ]

  const ADMIN_ROUTES = [
    { path: "", element: <AdminDashboard /> },
    { path: "society-details", element: <SocietyDetails /> }
  ]

  const SECRETARY_ROUTES = [
    { path: "dashboard", element: <SecretaryDashboard /> },
    { path: "residents", element: <GetResidents /> },
    { path: "maintenance/create", element: <CreateMaintenance /> },
    { path: "maintenance", element: <GetMaintenance /> },
    { path: "payment", element: <GetPayment /> },
    { path: "events/create", element: <AddEvent /> },
    { path: "events", element: <GetEvent /> },
    { path: "security", element: <GetEvent /> },
  ]

  const RESIDENTIAL_ROUTES = [
    { path: "dashboard", element: < ResidentialDashboard /> },
    { path: "payment", element: < PayMaintenance /> },
    { path: "payment-history", element: < PaymentHistory /> },
    { path: "flat-details", element: < FlatDetails /> },
  ]

  const GUARD_ROUTES = [
    { path: "dashboard", element: <SecurityGuardDashboard /> },
    { path: "add-guest", element: <AddGuestInformation /> },
    { path: "residential", element: <GetAllResidential /> },
  ]


  return <>
    <ToastContainer />

    <Routes>

      <Route path='/' element={<Home />} />

      {PUBLIC_ROUTES.map((item, index) => (
        <Route
          key={index}
          path={item.path}
          element={
            <ErrorBoundary resetKeys={[location.pathname]} FallbackComponent={ErrorFallback}>
              <Suspense fallback={<Fallback />}>
                {item.element}
              </Suspense>
            </ErrorBoundary>
          }
        />
      ))}

      <Route path='/admin' element={<AdminProtected><AdminDashboard /></AdminProtected>}>
        {
          ADMIN_ROUTES.map((item, index) => <Route
            key={index}
            index={item.path === ""}
            path={item.path}
            element={
              <ErrorBoundary resetKeys={[location.pathname]} FallbackComponent={ErrorFallback}>
                <Suspense fallback={<Fallback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>
            }
          />)
        }
      </Route>



      {/* <Route path='/secretary' element={<SecretaryProtected><SecretaryDashboard /></SecretaryProtected>}>
        {
          SECRETARY_ROUTES.map((item, index) => <Route
            key={index}
            path={item.path}
            element={
              <ErrorBoundary resetKeys={[location.pathname]} FallbackComponent={ErrorFallback}>
                <Suspense fallback={<Fallback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>
            }
          />)
        }
      </Route> */}
  <Route path="/dashboard" element={<SocietyDashboard />} />


      <Route path='/residential' element={<ResidentialProtected><ResidentialDashboard /></ResidentialProtected>}>
        {
          RESIDENTIAL_ROUTES.map((item, index) => <Route
            key={index}
            path={item.path}
            element={
              <ErrorBoundary resetKeys={[location.pathname]} FallbackComponent={ErrorFallback}>
                <Suspense fallback={<Fallback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>
            }
          />)
        }
      </Route>



      <Route path='/securityguard' element={<GuardProtected><SecurityGuardDashboard /></GuardProtected>}>
        {
          GUARD_ROUTES.map((item, index) => <Route
            key={index}
            path={item.path}
            element={
              <ErrorBoundary resetKeys={[location.pathname]} FallbackComponent={ErrorFallback}>
                <Suspense fallback={<Fallback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>
            }
          />)
        }
      </Route>

    </Routes >
  </>
};


export default App

