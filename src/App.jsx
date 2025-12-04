import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import Home from './Pages/Home'
import ErrorPage from './Components/ErrorPage'
import About from './Pages/About'
import Contact from './Pages/Contact'
import VisualDesigning from './Pages/VisualDesigning'
import WebDesign from './Pages/WebDesign'
import Development from './Pages/Development'
import MobileApp from './Pages/MobileApp'
import WebHosting from './Pages/WebHosting'
import AwsHosting from './Pages/AwsHosting'
import Testing from './Pages/Testing'
import SecurityAudit from './Pages/SecurityAudit'
import Mosa from './Pages/Mosa'
import MlmSoftware from './Pages/MlmSoftware'
import Services from './Pages/Services'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement:<ErrorPage/>,
      children: [
        {
          path: "/",
          element: <Home />
        }
        ,
        {
          path: "/about",
          element: <About />
        }
        ,
        {
          path: "/contact",
          element: <Contact />
        }
        ,
        {
          path: "/services/visual-designing",
          element: <VisualDesigning/>
        }
        ,
        {
          path: "/services/web-design",
          element: <WebDesign/>
        }
        ,
        {
          path: "/services/development",
          element: <Development/>
        }
        ,
        {
          path: "/services/mobile-app",
          element: <MobileApp/>
        }
        ,
        {
          path: "/services/web-hosting",
          element: <WebHosting/>
        }
        ,
        {
          path: "/services/aws-hosting",
          element: <AwsHosting/>
        }
        ,
        {
          path: "/services/testing",
          element: <Testing/>
        }
        ,
        {
          path: "/services/security-audit",
          element: <SecurityAudit/>
        }
        ,
        {
          path: "/services/mosa",
          element: <Mosa/>
        }
        ,
        {
          path: "/services/mlm-software",
          element: <MlmSoftware/>
        }
        ,
        {
          path: "/services",
          element: <Services/>
        }
        ,

      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App