
import './App.css';
import Header from "./header/Header";
import DepartmentLogin from './DepartmentLogin/DepartmentLogin';
import { BrowserRouter, Route,Routes } from 'react-router-dom';
import Department from './pages/Department';
import Vendor from './pages/Vendor';
import VendorLogin from './DepartmentVendor/VendorLogin';
import DepartLogin from './DepartmentVendor/DepartLogin';

import DualButton from './DepartmentVendor/DualButton';
import TwoButtons from "./DepartmentVendor/TwoButtons";
import Financial from "./financial/Financial";
import Card from "./Card/Card";
import AllCards from "./Card/AllCards";
import MiddlePart from "./middlePart/MiddlePart"
import DocumentEntry from './OnlineServices/DocumentEntry';
import UserLogin from "./OnlineServices/CradPrime/UserLogin";
import NewRegistration from "./OnlineServices/CradPrime/NewRegistration";
import Societies from "./OnlineServices/Societies/Societies";
import SocietieRegistration from './OnlineServices/Societies/SocietieRegistration';
import SocietieUserLogin from './OnlineServices/Societies/SocietieUserLogin';
import Slogin from './OnlineServices/Societies/Slogin';
import SocietieInRegistration from './OnlineServices/Societies/SocietieInRegistration';
import Navbar from './OnlineServices/Societies/Nav';
import Business from "./Services/Business/Business";
import DutyFee from './Services/Business/DutyFee';
import EaseService from './Services/Business/EaseService';
import Service from './Services/Business/Service';
import Adjust from './Services/Business/Adjust';
import NavMenu from './SideNavBar/NavMenu';
import SampleNav from './SideNavBar/SampleNav';
import Update from "./LatestUpdates/Update";
import Footer from './Footer/Footer';
import FirstPart from './FirstPart/FirstPart';
import OurVision from './OurVision/OurVision';
import InConIn from "./InputConnectInput/InConIn";
import UnitRates from './UnitRates/UnitRates';
import ClickVisibleReadOnly from './ClickVisibleReadOnly/ClickVisibleReadOnly';
import SideBar from './SideBar/SideBar';
import DutyFeeCalculator from './DutyFeeCalculator/DutyFeeCalculator';
import TodoList from './TodoList/TodoList';
import MarketValue from './MarketValue/MarketValue';
import SiteMap from './OtherLinks/SiteMap';
import ZeroSignUp from './ZeroPoverty/ZeroSignUp';
import Fr from './Fr/Fr';
import Searching from './Searching/Searching';
import PraTodoList from './TodoList/PraTodoList';
import PTodoList from './TodoList/PTodoList';
import Grid from './Practice/Grid';
import ThreeDivs from './Practice/ThreeDivs';
import MovieList from './Practice/MovieList';
import Ibomma from "./IBOMMA/Ibomma";
import IbommaJson from './IBOMMA/IbommaJson';
import PrTodoList from './TodoList/PrTodoList';


function App() {
  return (

    <div className="App">
      {/* <Example/> */}
      <BrowserRouter>
      {/* <PrTodoList/>
      <IbommaJson/>
      <Ibomma/>
      <MovieList/>
      <ThreeDivs/>
      <Grid/>
      <PTodoList/>
      <PraTodoList/>
      <Searching/>
      <Fr/>
      <ZeroSignUp/> */}
      <SiteMap/>
      
{/* 
      <MarketValue/>
      <TodoList/>
      <DutyFeeCalculator/>
      <SideBar/>
      <ClickVisibleReadOnly/>

      <UnitRates/>

      <InConIn/>

      <OurVision/>

      <FirstPart/>
      <Footer/>
  <SampleNav/>
      <Update/>

    
      <NavMenu/>

      <Adjust/>
      <Service/>
      <EaseService/>
      <DutyFee/>
      <Business/>

      <Navbar/>
      <SocietieInRegistration/>
      <SocietieUserLogin/>
      

      <Societies/>
      <UserLogin/>
      
      

      <DocumentEntry/>
      <MiddlePart/>

      <AllCards/>
      <Card/>
      
      <Financial/>

      <Header/>


      <VendorLogin/>
      <DepartLogin/>

      <DepartmentLogin/>
      <TwoButtons/>
      <DualButton/>
      <NewRegistration/>
      <UserLogin/> */}
      <Routes> 
{/* <Route path="/dutyFee" element={<DutyFeeCalculator/>}/> */}
{/* <Route path="/" element={<Service/>}/> */}
        {/* <Route path="/" element={<SocietieRegistration/>}/> */}
        {/* <Route path="/Slogin" element={<Slogin/>}/> */}
        {/* <Route path="/" element={<NewRegistration/>}/> */}
        {/* <Route path="/" element={<UserLogin/>}/> */}
        

        {/* <Route path="/" element={<UserLogin/>}/> */}
        {/* <Route path="/NewRegistration" element={<NewRegistration/>}/> */}
        {/* <Route path="/userLogin" element={<Department/>}/> */}
        {/* <Route path="/loginavvu" element={<Department/>}/> */}
        {/* <Route path="/entryKivaccha" element={<DocumentEntry/>}/> */}
        {/* <Route path="/user" element={<DocumentEntry/>}/> */}

        {/* <Route path="/off" element={<Vendor/>}/> */}

{/* <Route path="/" element={}/>

{/* <Route path="/" element={<TwoButtons/>}/> */}
{/* <Route path="/vendor" element={<VendorLogin/>}/> */}
{/* <Route path="/depart" element={<DepartLogin/>}/> */}
{/* <Route path="*" element={<h1>please enter correct</h1>}/> */}
      </Routes>
     

</BrowserRouter>
      
    </div>
     
  );
}

export default App;
