

import React, { useState } from 'react';
import './Message.css';
import { useParams } from 'react-router-dom';
import { useLocation } from 'react-router-dom';



const Message = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);

    const name = params.get('name');
    let Fname = sessionStorage.getItem("name");
    let id = sessionStorage.getItem("id");


    const [formData, setFormData] = useState({
        Fromuser: Fname,
        Touser:name,
        Message: '',
        Id: id,
        Fromuser: Fname,
       
    });


    const handleChange = (e) => {

            setFormData({
                ...formData,
                [e.target.name]: e.target.value
            });
        
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();

        try {
            const response = await fetch("https://localhost:7182/api/Chats/Message" ,{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            console.log(formData);
            alert(result.message);
            console.log(result.message);
            
            if (result.redirectUrl) {
                window.location.href = result.redirectUrl;
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className="Msg_back">

            <div className="Msg-container">
                <h2>Send Message to Workers</h2>
                <form onSubmit={handleSubmit} encType="multipart/form-data">

                   

                    <div className="reg-input-group">
                        <lable>Message</lable>
                        <input type="text" name="Message" value={formData.Message} onChange={handleChange} />
                    </div>

                   
                    <div className="btn">
                        <button type="submit">Send</button>
                    </div>

                   
                </form>
            </div>
        </div>
    );
};

export default Message;

