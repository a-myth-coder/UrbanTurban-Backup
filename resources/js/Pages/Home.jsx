import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import HeroSection from "@/Components/HeroSection";
import Testimonial from "@/Components/Testimonial";
import FeaturedCategories from "@/Components/FeaturedCategories";
import TrustBadges from "@/Components/TrustBadges";


export default function Home({ products }) {


    return (

        <AppLayout>
            <HeroSection></HeroSection>
            <FeaturedCategories></FeaturedCategories>
            <Testimonial></Testimonial>
            <TrustBadges></TrustBadges>

        </AppLayout>

    );



}