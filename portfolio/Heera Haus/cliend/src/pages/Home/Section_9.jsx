import React from 'react';

const Section_9 = () => {
    return (
        <div id="dualCarousel" className="carousel slide p-5" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#dualCarousel" data-bs-slide-to="0" className="active" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#dualCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#dualCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <img src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/05_MAY/AppBanner/02/Desktop.jpg" className="d-block w-100 rounded custom-img" alt="Slide 1A" />
                        </div>
                        <div className="col-md-6">
                            <img src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/04_APR/Banner/kids/01/SC_desktop.jpg" className="d-block w-100 rounded custom-img" alt="Slide 1B" />
                        </div>
                    </div>
                </div>
                <div className="carousel-item">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <img src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/03_MAR/Banner/PoP/01/Desktop_Slider.jpg" className="d-block w-100 rounded custom-img" alt="Slide 2A" />
                        </div>
                        <div className="col-md-6">
                            <img src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/04_APR/Banner/kids/01/SC_desktop.jpg" className="d-block w-100 rounded custom-img" alt="Slide 2B" />
                        </div>
                    </div>
                </div>
                <div className="carousel-item">
                    <div className="row g-3">
                        <div className="col-md-6">
                            <img src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/05_MAY/AppBanner/02/Desktop.jpg" className="d-block w-100 rounded custom-img" alt="Slide 3A" />
                        </div>
                        <div className="col-md-6">
                            <img src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/03_MAR/Banner/PoP/01/Desktop_Slider.jpg" className="d-block w-100 rounded custom-img" alt="Slide 3B" />
                        </div>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#dualCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#dualCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default Section_9;
