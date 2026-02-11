import React, { use } from 'react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper,SwiperSlide } from 'swiper/react';
import ReviewCard from '../ReviewCard/ReviewCard';

const Reviews = ({reviewspromise}) => {
    const reviews = use(reviewspromise);
    console.log(reviews)
    return (
        <div className='max-w-7xl mx-auto'>
            <h3 className='text-3xl font-bold text-center'>What our customers are sayings</h3>
            <p className='my-5 text-center'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>
            <Swiper
 effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        coverflowEffect={{
            loop:true,
            spaceBetween:30,
          rotate: 30,
          stretch: '50%',
          depth: 200,
          modifier: 1,
          scale:0.75,
          slideShadows: true,
            
       
         
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination,Autoplay]}
        className="mySwiper"
autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
            > 
{
    reviews.map(revie=><SwiperSlide key={revie.id}>
    <ReviewCard revie={revie}></ReviewCard>
        </SwiperSlide>)
}






            </Swiper>
        </div>
    );
};

export default Reviews;