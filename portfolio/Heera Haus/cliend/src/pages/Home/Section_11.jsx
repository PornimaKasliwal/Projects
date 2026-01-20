import React from 'react'

const Section_11 = () => {
    return <>
        <div className="container-fluid w-100" >
            <div className="row ">
                <div className="col-12 col-sm-12 col-md-6 col-lg-6 w-60 rounded-3 py-4 px-3">
                    <div className='position-absolute'>
                        <img
                            className='img-fluid  w-75 rounded-3 ' height={100}
                            src="https://cdn.caratlane.com/media/static/images/web/HOME-PAGE-TRYATHOME.png" alt="" />
                    </div>
                    <div className='position-relative top-100' style={{ marginTop: 10 }}>
                        <h1 className='text-white'>Unsure About
                            What Design to Pick?.</h1>
                        <button className='btn' style={{ backgroundColor: "#6b625e", color: "white" }}>BOOK A TRAIL AT HOME</button>
                    </div>

                </div>
                <div className="col-12 col-sm-12 col-md-6 col-lg-6 w-60 rounded-3 py-4 px-3">
                    <div className='position-absolute'>
                        <img
                            className='img-fluid  w-100 rounded-3 ' height={100}
                            src="https://cdn.caratlane.com/media/static/images/web/Homepagetryathome-1.png" alt="" />
                    </div>
                    <div className='position-relative top-100' style={{ marginTop: 40 }}>
                        <h1 className='text-white'>View Designs on
                            Live Video Call</h1>
                        <button className='btn' style={{ backgroundColor: "#6b625e", color: "white" }}>SCHEDULE A VIDEO CALL</button>
                    </div>
                    {/* <img
                        className='img-fluid  w-70 rounded-3 ' height={100}
                        src="https://cdn.caratlane.com/media/static/images/web/Homepagetryathome-1.png" alt="" /> */}
                </div>
            </div>
        </div>
    </>
}

export default Section_11