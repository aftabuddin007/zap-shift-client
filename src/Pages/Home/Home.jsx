import React from 'react';
import Banner from '../Banner/Banner';
import HowWorksPage from '../HowWorksPage/HowWorksPage';
import Services from '../Services/Services';
import Brands from '../Brands/Brands';
import Reviews from '../Reviews/Reviews';
import FeaturesSection from '../FeatureSection/FeaturesSection';
import Collapes from '../Collapes/Collapes';
const reviewspromise = fetch('/reviews.json')
.then(res=>res.json())

const Home = () => {
    return (
        <div className=''>
            <Banner></Banner>
            <HowWorksPage></HowWorksPage>
            <Services></Services>
            <Brands></Brands>
            <FeaturesSection></FeaturesSection>
            <Reviews reviewspromise={reviewspromise} ></Reviews>
            <Collapes></Collapes>
        </div>
    );
};

export default Home;