import React, { useRef } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const teamMembers = [
  {
    name: "Kayte Foster",
    thumb: "assets/img/team/Kayte-Foster.jpg",
    social: {
      icon: "fab fa-instagram",
      url: "https://www.instagram.com/kaytefoster",
    },
  },
  {
    name: "Maria Erikson",
    thumb: "assets/img/team/Maria-Erikson.jpg",
    social: {
      icon: "fab fa-instagram",
      url: "https://www.instagram.com/portfolio.maria",
    },
  },
  {
    name: "Nia John",
    thumb: "assets/img/team/Nia-John.jpg",
    social: {
      icon: "fab fa-twitter",
      url: "https://x.com/niathedezigner",
    },
  },
  {
    name: "Hazel Bron",
    thumb: "assets/img/team/Hazel-Bron.jpg",
    social: {
      icon: "fab fa-twitter",
      url: "https://x.com/hazel_bron",
    },
  },
  {
    name: "Savannah Horrus",
    thumb: "assets/img/team/Savannah-Horrus.jpg",
    social: {
      icon: "fab fa-twitter",
      url: "https://x.com/iamadesignerhmu",
    },
  },
];

const TeamTwo = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500,
    autoplaySpeed: 5000,
    cssEase: "linear",
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="team-area-2 space">
      <div className="container">
        <div className="row gx-30 justify-content-center">
          <div className="col-lg-7">
            <div className="title-area text-center">
              <span className="sub-title">
                <img src="assets/img/icon/title_left.svg" alt="shape" />
                Our Team Member
              </span>
              <h2 className="sec-title style2">
                Strategic Solutions for Business Growth
              </h2>
            </div>
          </div>

          <div className="row gx-30 global-carousel team-slider2">
            <Slider ref={sliderRef} {...settings}>
              {teamMembers.map((member) => (
                <div className="p-3" key={member.name}>
                  <div className="team-box">
                    <div className="team-box_img">
                      <img src={member.thumb} alt={member.name} />
                    </div>

                    <div className="team-box_content">
                      <h4 className="team-box_title">
                        <Link to="/team-details">{member.name}</Link>
                      </h4>
                      <div className="team-social_wrap">
                        <div className="social-btn style2">
                          <Link
                            to={member.social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className={member.social.icon} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamTwo;