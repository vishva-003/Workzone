import axios from 'axios';
import React, { useEffect, useState } from 'react'
import image1 from '../../assets/image1.webp'
import image2 from '../../assets/image2.webp'
import image3 from '../../assets/image3.webp'
import image4 from '../../assets/image4.jpeg'
import image5 from '../../assets/image5.webp'
import image6 from '../../assets/image6.webp'
import image7 from '../../assets/image7.webp'
import image8 from '../../assets/image8.webp'
import image9 from '../../assets/image9.webp'
import image10 from '../../assets/image10.webp'
import image11 from '../../assets/image11.webp'
import image12 from '../../assets/image12.webp'
import image13 from '../../assets/image13.jpeg'
import image14 from '../../assets/image14.jpeg'
import image15 from '../../assets/image15.jpeg'
import profilesql from '../../assets/profileSql.png'


const Building = () => {
   const [datas, setData] = useState([]);

    useEffect(() =>
    {
        const fetchData = async () =>
        {
            try
            {
                    const response = await axios.get("https://localhost:7182/api/Workzone");
                    if (!response)
                    {
                        throw Error("Unable to connect to API");
                    }
                    setData(response.data);
            } catch (error)
                {
                    console.log(error);
                }
        };
            fetchData();
        }, []);


    return (
        <div className="workcontain">
                
            {/* code for Bulding Constors */}

            <div className="imgtitle">
                <h1>Bulding constors</h1>

            </div>
            <div className="workdetails">
                <div className="object">
                    {datas.filter(item => item.professional === "Building construction").map((item, index) => (
                        <div className="one">
                            <item key={index}>
                                <img src={item.profile}/>
                                <h2>{item.name}</h2>
                                <p><b>Profession :</b>{item.professional}</p>
                                <p><b>Year of Experience :</b> {item.experience}</p>
                                <p><b>Email Id :</b> {item.email}</p>
                                <p> <b>MobileNo:</b>  {item.mobileNo}</p>
                                <button
                                    onClick={() =>
                                        window.location.href = `/Message?name=${item.Name}`} >
                                    Message
                                </button>
                                <hr></hr>
                            </item>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        );
    };


export default Building;