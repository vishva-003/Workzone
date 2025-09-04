import React, { useState } from 'react'
import profileicon from '../../Component/assets/profileicon.png'
import usericon from '../../Component/assets/usericon.png'
import lockicon from '../../Component/assets/lockicon.png'
// import bglog from '../../Component/assets/bglog.jpg'
import './Signin.css'
; 


const Signin = () => {

    const [formData, setFormdata] = useState({

        Username: '',
        Password: ''
    });

    const handlechange = (e) => {
        setFormdata({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("https://localhost:7182/api/Workzone/Login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            }).then(response => response.json())
                .then(data => {
                    if (data.message.includes("Login Successful")) {
                        // Store in sessionStorage
                        sessionStorage.setItem("name", data.name);
                        sessionStorage.setItem("username", data.username);
                        sessionStorage.setItem("role", data.role);
                        sessionStorage.setItem("id", data.id);
                        // Redirect
                        window.location.href = data.redirectUrl;
                    }
                });

            //const result = await response.json();
            
            //alert(result.message);
            //console.log(result.message);
            //if (result.redirectUrl) {
            //    window.location.href = result.redirectUrl;
            //}

            //if (response.ok) {
            //    sessionStorage.setItem('name', data.Name);
            //}


            //if (result.redirectUrl) {
            //    window.location.href = result.redirectUrl;
            //}
        } catch (error) {
            console.error('Error:', error);
        }
        };


        return (
            <div className="sign_backimg">
                <div className="image">
                    {/* <img src={bglog} alt="User Icon" /> */}
                </div>


                <div className="login-container">

                    <div className="profile-icon">
                        <img src={profileicon} alt="User Icon" />
                    </div>
                    <h2>Sign in</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label >
                                <img src={usericon} alt="User" /> Username
                            </label>
                            <input type="text" name="Username" value={formData.Username} onChange={handlechange} />
                        </div>
                        <div className="input-group">
                            <label >
                                <img src={lockicon} alt="Password" /> Password
                            </label>
                            <input type="password" name="Password" value={formData.Password} onChange={handlechange} />
                        </div>
                        <div className="btn">
                            <button type="submit">Login</button>
                        </div>

                        <div className="options">
                            <label>
                                <input type="checkbox" name="remember" /> Remember me
                            </label>
                            <a href="#">Forgot Password?</a>

                        </div>
                        <div className="para">
                            <p>You don't have any account? please <a href='/Register'>Register</a></p>

                        </div>

                    </form>
                </div>
            </div>


        );


    };

    export default Signin;