import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { Introduction } from '@/pages/docs/Introduction'
import { Installation } from '@/pages/docs/Installation'
import { QuickStart } from '@/pages/docs/QuickStart'
import { Configuration } from '@/pages/docs/Configuration'
import { ApiReference } from '@/pages/docs/ApiReference'
import { Examples } from '@/pages/Examples'
import { Playground } from '@/pages/Playground'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/docs" element={<Introduction />} />
          <Route path="/docs/installation" element={<Installation />} />
          <Route path="/docs/quick-start" element={<QuickStart />} />
          <Route path="/docs/configuration" element={<Configuration />} />
          <Route path="/docs/api" element={<ApiReference />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/playground" element={<Playground />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
