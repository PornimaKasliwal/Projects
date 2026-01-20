import React from 'react'

const Section_7 = () => {
    return <>


        <div class="card">
            <div className="card-header" style={{ backgroundColor: "#ebe4ff", color: "#4f3267" }}>
                <h3 className='py-2 text-center'>CartLane Collection</h3>
            </div>
            <div class="card-body">
                <div className="row">
                    <div className="col-3">
                        <div className=' d-flex justify-content-between gap-3'>
                            <img className='img-fluid  rounded-4 ' height={250}
                                src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/04_APR/others/collection/luna_d.jpg" alt="" />
                            <img className='img-fluid  rounded-4 ' height={250}
                                src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/04_APR/others/collection/01/adaa_d.jpg" alt="" />
                            <img className='img-fluid  rounded-4 ' height={250}
                                src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/04_APR/others/collection/aaranya_d.jpg" alt="" />
                            <img className='img-fluid  rounded-4 ' height={250}
                                src="https://cdn.caratlane.com/media/static/images/V4/2025/CL/04_APR/others/collection/eternity_d.jpg" alt="" />

                        </div>

                    </div>
                </div>
                <div className="card-foote1r"></div>
            </div>
        </div>
        <div className='my-4 d-flex justify-content-center align-items-center'>
            <button className="btn " style={{ backgroundColor: "purple", color: "white", padding: "10px 20px" }}>
                VIEW ALL COLLECTION
            </button>
        </div>


    </>
}




export default Section_7