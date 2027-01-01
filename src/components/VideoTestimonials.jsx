import React, { useRef, useState, useCallback, useEffect } from "react";
import Slider from "react-slick";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";

import "slick-carousel/slick/slick.css";
import "yet-another-react-lightbox/styles.css";
// import "./VideoTestimonials.css";

const videoTestimonials = [
  {
    // name: "Darrell Steward",
    video: "/assets/videos/testimonial-1.mp4",
    thumb: "/assets/img/team/thumbnail-1.png",
  },
  {
    // name: "Fahad Hossain",
    video: "/assets/videos/testimonial-2.mp4",
    thumb: "/assets/img/team/thumbnail-2.png",
  },
  {
    // name: "Javed Tanvir",
    video: "/assets/videos/testimonial-3.mp4",
    thumb: "/assets/img/team/thumbnail-3.png",
  },
  {
    // name: "Nafiz Islam",
    video: "/assets/videos/testimonial-4.mp4",
    thumb: "/assets/img/team/thumbnail-4.png",
  },
];

const SliderArrow = ({ direction, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`${direction === "next" ? "Next" : "Previous"} testimonials`}
    className={`video-testimonials-arrow video-testimonials-arrow--${direction}`}
  >
    <i className={`fas fa-arrow-${direction === "next" ? "right" : "left"}`} />
  </button>
);

// Loop, autoplay and arrows only when there are more videos than visible slides.
const layoutFor = (slidesToShow) => {
  const canSlide = videoTestimonials.length > slidesToShow;
  return { slidesToShow, infinite: canSlide, autoplay: canSlide, arrows: canSlide };
};

const VideoTestimonials = () => {
  const sliderRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const isLightboxOpen = lightboxIndex >= 0;

  const settings = {
    ...layoutFor(4),
    dots: false,
    slidesToScroll: 1,
    autoplaySpeed: 5000,
    speed: 500,
    pauseOnHover: true,
    pauseOnFocus: true,
    cssEase: "ease",
    nextArrow: <SliderArrow direction="next" />,
    prevArrow: <SliderArrow direction="prev" />,
    responsive: [
      { breakpoint: 1200, settings: layoutFor(3) },
      { breakpoint: 992, settings: { ...layoutFor(2), arrows: false } },
      { breakpoint: 768, settings: { ...layoutFor(1), arrows: false } },
    ],
  };

  const slides = videoTestimonials.map((member) => ({
    type: "video",
    title: member.name,
    width: 1280,
    height: 720,
    poster: member.thumb,
    sources: [
      {
        src: member.video,
        type: "video/mp4",
      },
    ],
  }));

  const openLightbox = useCallback((index) => {
    sliderRef.current?.slickPause();
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(-1);
  }, []);

  // Resume slider after lightbox has closed.
  useEffect(() => {
    if (!isLightboxOpen) {
      sliderRef.current?.slickPlay();
    }
  }, [isLightboxOpen]);

  return (
    <section className="team-area-1 space video-testimonials-section">

      {/* Heading */}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-9">
            <div className="title-area text-center">

              <span className="sub-title">
                <img
                  src="/assets/img/icon/title_left.svg"
                  alt=""
                />
                Video Testimonials
              </span>

              <h2 className="sec-title style2 text-white aos-init aos-animate">
                Hear What Our Clients Say in Their Own Words
              </h2>

            </div>
          </div>
        </div>
      </div>

      {/* Video Slider */}
      <div className="container">
        <div className="video-testimonials-slider">
          <Slider ref={sliderRef} {...settings}>
            {videoTestimonials.map((member, index) => (
              <div className="video-testimonial-slide" key={member.video}>

                <button
                  type="button"
                  className="video-testimonial-card"
                  onClick={() => openLightbox(index)}
                  aria-label={`Play video testimonial by ${member.name}`}
                >

                  {/* Static thumbnail image (instant load) */}
                  <img
                    src={member.thumb}
                    alt={`${member.name} video testimonial`}
                    className="video-testimonial-thumbnail"
                    loading="lazy"
                  />

                  <span className="video-testimonial-overlay">
                    <i className="fas fa-play-circle" />
                  </span>

                  <span className="video-testimonial-name">
                    {member.name}
                  </span>

                </button>

              </div>
            ))}

          </Slider>
        </div>
      </div>

      {/* Video Lightbox */}
      <Lightbox
        open={isLightboxOpen}
        close={closeLightbox}
        index={lightboxIndex}
        slides={slides}
        plugins={[Video]}
        carousel={{
          finite: true,
          preload: 1,
        }}
        controller={{
          closeOnBackdropClick: true,
          closeOnPullDown: true,
        }}
        video={{
          autoPlay: true,
          controls: true,
          playsInline: true,
        }}
        animation={{
          fade: 300,
          swipe: 300,
        }}
        styles={{
          container: {
            backgroundColor: "rgba(0, 0, 0, 0.96)",
          },
          root: {
            "--yarl__color_backdrop": "rgba(0, 0, 0, 0.96)",
            "--yarl__slide_captions_container_background":
              "transparent",
          },
          slide: {
            padding: "60px 40px",
          },
          button: {
            filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.5))",
          },
        }}
        on={{
          view: ({ index }) => {
            setLightboxIndex(index);
          },
        }}
      />

    </section>
  );
};

export default VideoTestimonials;