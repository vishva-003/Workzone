
import React from 'react'
import Emp from '../../assets/Emp.js'
import '../Works/Work.css'

import { useLocation } from 'react-router-dom';


const Works = () =>{
   
    

    return (
        <div className="workcontain">

            {/* code for Bulding Constors */}

            <div className="imgtitle">
                <h1>Bulding constors</h1>
                
            </div>
            <div className="workdetails">
                <div className="object">
                    {Emp.filter(item => item.Professional === "Building construction").map((item, index) => (
                        <div className="one">
                            <item key={index}>
                                <img src={item.Profile}></img>
                                <h2>{item.Name}</h2>
                                <p><b>Profession :</b>{item.Professional}</p>
                                <p><b>Year of Experience :</b> {item.Experience}</p>
                                <p><b>Email Id :</b> {item.Email}</p>
                                <p> <b>MobileNo:</b>  {item.MobileNo}</p>
                                <button
                                    onClick={() =>
                                        window.location.href = `/Message?name=${item.Name}`}
                                >
                                    Message
                                </button>
                                <hr></hr>
                            </item>
                        </div>
                    ))}
                </div>
            </div>

            <a href='/Building'>click here for more</a>

            {/* code for Web Developer */}


                     <div className="imgtitle">
                <h1>Web Developer</h1>
                
            </div>
            <div className="workdetails">
                <div className="object">
                    {Emp.filter(item=>item.Professional==="Web Developer").map((item, index) => (
                        <div className="one">
                            <item key={index}>
                                <img src={item.Profile}></img>
                                <h2>{item.Name}</h2>
                                <p><b>Profession :</b>{item.Professional}</p>
                                <p><b>Year of Experience :</b> {item.Experience}</p>
                                <p><b>Email Id :</b> {item.Email}</p>
                                <p> <b>MobileNo:</b>  {item.MobileNo}</p>
                                <button
                                    onClick={() =>
                                        window.location.href = `/Message?name=${item.Name}`}
                                >
                                    Message
                                </button>
                                <hr></hr>
                            </item>
                        </div>
                    ))}
                </div>
            </div>

            <a href='/Web'>click here for more</a>

            {/* code for Landscape */}

                            <div className="imgtitle">
                <h1>Landscape</h1>
                
            </div>
            <div className="workdetails">
                <div className="object">
                    {Emp.filter(item=>item.Professional==="Landscape").map((item, index) => (
                        <div className="one">
                            <item key={index}>
                                <img src={item.Profile}></img>
                                <h2>{item.Name}</h2>
                                <p><b>Profession :</b>{item.Professional}</p>
                                <p><b>Year of Experience :</b> {item.Experience}</p>
                                <p><b>Email Id :</b> {item.Email}</p>
                                <p> <b>MobileNo:</b>  {item.MobileNo}</p>
                                <button
                                    onClick={() =>
                                        window.location.href = `/Message?name=${item.Name}`
                                    }
                                >
                                    Message
                                </button>
                                <hr></hr>
                            </item>
                        </div>
                    ))}
                </div>
            </div>

            <a href='/Landscape'>click here for more</a>
        </div>

        

    )
}
        

    export default Works;