import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import amazon from '../../assets/brands/amazon.png';
import amazon_vector from '../../assets/brands/amazon_vector.png'
import cacio from '../../assets/brands/casio.png'
import moonstar from '../../assets/brands/moonstar.png'
import randstand from '../../assets/brands/randstad.png'
import star from '../../assets/brands/star.png'
import start_people from '../../assets/brands/start_people.png';

const brandLogos = [start_people,star,randstand,amazon,amazon_vector,cacio,moonstar,]
const Brands = () => {
    return (
        <div className='max-w-7xl mx-auto my-20'>
            <Swiper
        slidesPerView={4}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        modules={[Autoplay,Pagination,Navigation]}
        loop={true}
         autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        
        >
            {
                brandLogos.map(logo=><SwiperSlide>
                    <img src={logo} alt="" />
                    </SwiperSlide>)
            }
        
        



        </Swiper>
        </div>
    );
};

export default Brands;