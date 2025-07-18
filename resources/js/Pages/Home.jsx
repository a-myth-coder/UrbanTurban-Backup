import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import HeroSection from "@/Components/HeroSection";
import Testimonial from "@/Components/Testimonial";


export default function Home({ products }) {


    return (

        <AppLayout>
            <HeroSection></HeroSection>
            <Testimonial></Testimonial>

        </AppLayout>

    );


}