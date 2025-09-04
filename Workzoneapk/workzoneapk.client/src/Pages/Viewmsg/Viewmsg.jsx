
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import './Viewmsg.css'

const Viewmsg = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);

    let Fname = sessionStorage.getItem("name");
   

    //const Fname = params.get('Fname');
    const [datas, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("https://localhost:7182/api/Chats");
                if (!response) {
                    throw Error("Unable to connect to API");
                }
                setData(response.data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchData();
    }, []);


    return (
     
                <div className="msg1-object">
                    {datas.filter(item => item.fromuser === Fname || item.touser === Fname).map((item, index) => (
                        <div className="msg1-1">
                            <item key={index}>
                                <h3><b>From:</b>{item.fromuser}</h3>
                                <h3><b>To:</b>{item.touser}</h3>
                                <h3>Message:</h3>
                                <p>{item.message}</p>
                            </item>
                        </div>
                    ))}
                </div>
    );
};


export default Viewmsg;