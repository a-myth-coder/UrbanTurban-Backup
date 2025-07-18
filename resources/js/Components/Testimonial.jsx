import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
    {
        name: "Aarav Mehta",
        title: "Verified Customer",
        text: "Absolutely love the quality and comfort! Urban Turban caps are now my daily go-to. The fit is just perfect.",
        image: "https://randomuser.me/api/portraits/men/75.jpg",
        rating: 5,
    },
    {
        name: "Simran Kaur",
        title: "Influencer",
        text: "Stylish, premium, and cultural—Urban Turban blends everything I look for in headwear. Got compliments all day!",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        rating: 4,
    },
    {
        name: "Rahul Sharma",
        title: "Returning Customer",
        text: "Fast shipping and premium feel. I’ve already ordered three more styles. Highly recommended!",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
    },
];

const StarRating = ({ count }) => {
    return (
        <div className="flex justify-center mb-2">
            {[...Array(5)].map((_, i) => (
                <svg
                    key={i}
                    className={`h-4 w-4 ${i < count ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.2 3.68a1 1 0 00.95.69h3.872c.969 0 1.371 1.24.588 1.81l-3.132 2.27a1 1 0 00-.364 1.118l1.2 3.68c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.132 2.27c-.785.57-1.84-.197-1.54-1.118l1.2-3.68a1 1 0 00-.364-1.118L3.032 9.107c-.783-.57-.38-1.81.588-1.81h3.872a1 1 0 00.95-.69l1.2-3.68z" />
                </svg>
            ))}
        </div>
    );
};

export default function Testimonial() {
    return (
        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-10">
                    What Our Customers Say
                </h2>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    loop={true}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                    }}
                >
                    {testimonials.map((t, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-gray-50 rounded-xl shadow-sm p-6 m-3 text-left h-full flex flex-col items-center justify-between">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="w-16 h-16 rounded-full object-cover mb-4"
                                />
                                <StarRating count={t.rating} />
                                <p className="text-gray-700 text-sm mb-4 italic">"{t.text}"</p>
                                <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                                <div className="text-xs text-gray-500">{t.title}</div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
