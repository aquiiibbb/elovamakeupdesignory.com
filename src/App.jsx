import { Routes, Route } from 'react-router-dom'
import Seo from './components/seo'
import Header from './components/header'
import Footer from './components/footer'
import Home from './pages/home'
import Ourstory from './pages/ourstory'
import CareerServices from './pages/careerservices'
import HireArtist from './pages/hireartist'
import CareerPath from './pages/carrerpath'
import StudyElovaa from './pages/studyelovaa'
import Curriculam from './pages/ourcurriculam'
import Ourlocation from './pages/ourlocation'
import Ourproduction from './pages/ourproduction'
import WhereToBuy from './pages/wheretobuy'
import Elovaablog from './pages/elovaablog'
import Mekupdesitory from './pages/mekupdesitory'
import SchoolCollaboration from './pages/schoolcollaboration'
import BecomeARetailer from './pages/becomearetailer'
import Elovaadirectory from './pages/elovaadirectory'
import ElovaaLocator from './pages/elovaalocator'
import Contact from './pages/contactus'
function App() {
  return (
    <>
      <Seo />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/ourstory" element={<Ourstory />} />
        <Route path="/careerservices" element={<CareerServices />} />
        <Route path="/hireartist" element={<HireArtist />} />
        <Route path="/careerpath" element={<CareerPath />} />
        <Route path="/studyelovaa" element={<StudyElovaa />} />
        <Route path="/ourcurriculam" element={<Curriculam />} />
        <Route path="/ourlocation" element={<Ourlocation />} />
        <Route path="/ourproduction" element={<Ourproduction />} />
        <Route path="/wheretobuy" element={<WhereToBuy />} />
        <Route path="/elovaablog" element={<Elovaablog />} />
        <Route path="/mekupdesitory" element={<Mekupdesitory />} />
        <Route path="/schoolcollaboration" element={<SchoolCollaboration />} />
        <Route path="/becomearetailer" element={<BecomeARetailer />} />
        <Route path="/elovaadirectory" element={<Elovaadirectory />} />
        <Route path="/elovaalocator" element={<ElovaaLocator />} />
        <Route path='/contactus' element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}
export default App