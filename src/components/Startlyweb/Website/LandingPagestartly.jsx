import React from 'react'
import SHeader from '../SHeader'
import SFooter from '../SFooter'
import HomeS from './SHome'
import SAboutus from './SAboutus'
import FeaturesS from './FeaturesS'
import Startlyservices from './Startlyservices'
import FaqS from './FaqS'
import Startlycontactus from './Startlycontactus'


const LandingPagestartly = () => {
  return (
    <>
    <SHeader/>
     <HomeS/>
      <SAboutus/>
      <Startlyservices/>
      <FeaturesS/>
      <FaqS/>
      <Startlycontactus/>
    <SFooter/>
    </>
  )
}

export default LandingPagestartly