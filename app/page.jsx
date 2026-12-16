import HeroShowcase from "@/Components/Section1/HeroShowcase";
import {HERO_GIFTS} from "@/Components/Section1/HeroGifts";
import OccasionSection from "@/Components/Section2-Ossociation/OccasionSection";
import NewYearSaleSection from "@/Components/Section3/NewYearSaleSection";
import ShopByPersonSection from "@/Components/Section4-byperson/ShopByPersonSection";
import GiftBoxSection from "@/Components/Section5-gift-boxs/GiftBoxSection";
import GiftComboSection from "@/Components/Section6-gift-combo/GiftComboSection";
import GiftBouquetsSection from "@/Components/Section-7/GiftBouquetsSection";
import MoneyBouquetsSection from "@/Components/Section-8/MoneyBouquetsSection";
import CustomGiftBoxSection from "@/Components/Section-9/CustomGiftBoxSection"
import DeliveryTransparencyData from "@/Components/Section-10/DeliveryTransparencyData";
import OccasionMomentsSection from "@/Components/Section-11/OccasionMomentsSection";


export default function Home() {


  return (
    <>
      <NewYearSaleSection/> 
      <OccasionSection />
  
    <HeroShowcase gifts={HERO_GIFTS} />
   
  
    <ShopByPersonSection/>
    <GiftBoxSection/>
    <GiftComboSection/>
    <GiftBouquetsSection/>
    <MoneyBouquetsSection/>
    <CustomGiftBoxSection/>
    <DeliveryTransparencyData/>
    <OccasionMomentsSection/>



    </>
  )
}