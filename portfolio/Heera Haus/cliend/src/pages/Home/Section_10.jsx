import React from 'react'
// import "../../assets/styles/style.css"

const Section_10 = () => {
    return <div className='container-fluid my-5'>
        <div class="card" style={{ backgroundColor: "#FFEDE5" }}>
            <div class="card-body p-0">
                <div className="row">
                    <div className="col-12 col-sm-12 col-md-6 col-lg-6">
                        <video
                            loop
                            autoPlay
                            playsInline
                            muted
                            className='img-fluid rounded-start-3 w-100 object-fit-cover'
                            src="https://assets.cltstatic.com/images/responsive/hp/Nearby-Store-Video.mp4"
                        ></video>
                    </div>
                    <div className="col-12 col-sm-12 col-md-6 col-lg-6 text-color text-center d-flex flex-column justify-content-center align-items-center">
                        <h3 className="mt-4 mt-lg-0">Find your favorite designs</h3>
                        <h3 className="m-0">at a Store Nearby</h3>

                        <div className="my-5 w-75">
                            <div className="custom-input-group d-flex align-items-center justify-content-between px-3 py-2">
                                <div className="d-flex align-items-center flex-grow-1">
                                    <i className="bi bi-geo-alt-fill me-2 icon-style"></i>
                                    <input
                                        type="text"
                                        className="custom-input"
                                        placeholder="Enter Pincode or City"
                                    />
                                </div>
                                <button className="change-btn bg-white bordered-bordered-pink">CHANGE</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
}

export default Section_10