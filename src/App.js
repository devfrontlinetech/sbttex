import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Header from "./components/layouts/header/header";
import Index from "./components/landing/index.jsx";
import About from "./components/pages/about.jsx";
import Products from "./components/pages/products.jsx";
// import Sofacloth from "./components/pages/hall-page/sofa-cloth.jsx";
import Certifications from "./components/pages/certifications.jsx";
import Contact from "./components/pages/contact.jsx";
import Sofacloth from "./components/pages/hall-page/sofa-cloth.jsx";
import ChairCloth from "./components/pages/hall-page/chair-cloth.jsx";
import DoorMat from "./components/pages/hall-page/door-mat.jsx";
import Curtains from "./components/pages/hall-page/curtains.jsx";
import CushionCover from "./components/pages/hall-page/cushion-cover.jsx";
import TableCloth from "./components/pages/kitchen-area/table-cloth.jsx";
import Carpet from "./components/pages/hall-page/carpet-rug.jsx";
import KitchenTowel from "./components/pages/kitchen-area/kitchen-towel.jsx";
import Napkin from "./components/pages/kitchen-area/napkin.jsx";
import DishTowel from "./components/pages/kitchen-area/dish-towel.jsx";
import Aprons from "./components/pages/kitchen-area/aprons.jsx";
import OvenMitt from "./components/pages/kitchen-area/oven-mitt.jsx";
import DoubleMitten from "./components/pages/kitchen-area/double-mitten.jsx";
import KitchenRug from "./components/pages/kitchen-area/kitchen-rugs-matts.jsx";
import BedSheet from "./components/pages/bed-area/bed-sheets.jsx";
import PillowCovers from "./components/pages/bed-area/pillow-covers.jsx";
import Duvets from "./components/pages/bed-area/duvets.jsx";
import Blankets from "./components/pages/bed-area/blankets.jsx";
import MosquitoNets from "./components/pages/bed-area/mosquito-net.jsx";
import BathTowel from "./components/pages/bath-area/bath-towel.jsx";
import BathMats from "./components/pages/bath-area/bath-mats.jsx";
import BathRobes from "./components/pages/bath-area/bath-robes.jsx";
import ShowerCurtains from "./components/pages/bath-area/shower-curtains.jsx";
import BeachTowel from "./components/pages/bath-area/beach-towel.jsx";
import BeachBed from "./components/pages/bath-area/beach-bed.jsx";
// import LivingHall from "./components/pages/category/living-linen.jsx";
import PrivacyPolicy from "./components/pages/policy/privacy-policy.jsx";
import JoinUs from "./components/pages/join-us.jsx";
import TermsConditions from "./components/pages/policy/terms-conditions.jsx";
import Scroll from "./components/pages/common/scroll.jsx";
import ScrollToTopButton from "./components/pages/common/scroll-top.jsx";
import SearchDropdown from "./components/pages/search-popup/search.jsx";
import TrackOrder from "./components/pages/track-order.jsx";
// import ThemeToggle from "./components/pages/common/theme.jsx";
import ShippingReturn from "./components/pages/shipping-return.jsx";
import Infrastructure from "./components/pages/infrastructure.jsx";
import BottomNav from "./components/layouts/mobile-menu/bottom-nav.jsx";
import FloatingContact from "./components/pages/common/float-icons.jsx";

// import LanguageSwitcher from "./components/pages/common/language-switcher.jsx";
// import TranslateComponent from "./components/pages/common/translate.jsx";

import Wishlist from "./components/pages/order-page/wishlist.jsx";
import Cart from "./components/pages/order-page/cart.jsx";

import Bath from "./components/pages/bath-area/bath.jsx";
import Bed from "./components/pages/bed-area/bed.jsx";
import Kitchen from "./components/pages/kitchen-area/kitchen.jsx";
import LivingLinen from "./components/pages/hall-page/living-hall.jsx";

// import BathLinen from "./components/pages/category/bath-linen.jsx";
// import BedLinen from "./components/pages/category/bed-linen.jsx";
// import KitchenLinen from "./components/pages/category/kitchen-linen.jsx";
// import LivingLinen from "./components/pages/category/living-linen.jsx";

function App() {
  return (
    <Router>
      {/* <Header /> */}
      <Scroll />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/contact" element={<Contact />} />

        {/* Living Hall Area */}
        <Route path="/living-hall" element={<LivingLinen />} />

        <Route path="/sofa-cloth" element={<Sofacloth />} />
        <Route path="/chair-cloth" element={<ChairCloth />} />
        <Route path="/door-mat" element={<DoorMat />} />
        <Route path="/curtains" element={<Curtains />} />
        <Route path="/cushion-covers" element={<CushionCover />} />
        <Route path="/table-cloth" element={<TableCloth />} />
        <Route path="/carpet-rug" element={<Carpet />} />
        <Route path="/living-linen" element={<LivingLinen />} />

        {/* Kitchen Area */}
        <Route path="/kitchen" element={<Kitchen />} />

        <Route path="/kitchen-towel" element={<KitchenTowel />} />
        <Route path="/napkin" element={<Napkin />} />
        <Route path="/dish-towel" element={<DishTowel />} />
        <Route path="/aprons" element={<Aprons />} />
        <Route path="/oven-mitt" element={<OvenMitt />} />
        <Route path="/double-mitten" element={<DoubleMitten />} />
        <Route path="/kitchen-rugs-matts" element={<KitchenRug />} />

        {/* Bed Linen */}
        <Route path="/bed" element={<Bed />} />

        <Route path="/bed-sheets" element={<BedSheet />} />
        <Route path="/pillow-covers" element={<PillowCovers />} />
        <Route path="/duvets" element={<Duvets />} />
        <Route path="/blankets" element={<Blankets />} />
        <Route path="/mosquito-nets" element={<MosquitoNets />} />

        {/* Bath Linen */}
        <Route path="/bath" element={<Bath />} />

        <Route path="/bath-towel" element={<BathTowel />} />
        <Route path="/bath-mats" element={<BathMats />} />
        <Route path="/bath-robes" element={<BathRobes />} />
        <Route path="/shower-curtains" element={<ShowerCurtains />} />
        <Route path="/beach-towel" element={<BeachTowel />} />
        <Route path="/beach-bed" element={<BeachBed />} />

        {/* Footer Routes */}

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/join-us" element={<JoinUs />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/search" element={<SearchDropdown />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/shipping-return" element={<ShippingReturn />} />
        <Route path="/infrastructure" element={<Infrastructure />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* ALL LINEN"S  */}

        {/* <Route path="/bath-linen" element={<BathLinen />} />
         <Route path="/bed-linen" element={<BedLinen />} />
        <Route path="/kitchen-linen" element={<KitchenLinen />} />
        <Route path="/living-linen" element={<LivingLinen />} /> */}
      </Routes>

      {/* <TranslateComponent /> */}
      {/* <LanguageSwitcher /> */}
      <BottomNav />
      <FloatingContact />
      <ScrollToTopButton />
      {/* <ThemeToggle /> */}
    </Router>
  );
}

export default App;
