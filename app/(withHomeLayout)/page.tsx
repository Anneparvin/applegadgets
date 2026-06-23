"use client"
import Banner from '@/components/modules/Home/Banner';
import { FeatureBenefitsStrip } from '@/components/modules/Home/FeatureBar';
import FeaturedCategories from '@/components/modules/Home/featured-categories';




const HomePage = () => {
    return (
        <div>
            <Banner/>
            <FeatureBenefitsStrip/>
            <FeaturedCategories/>
        </div>
    );
};

export default HomePage;