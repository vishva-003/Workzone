

import React, { useState } from 'react';
import bglog from '../../Component/assets/bglog.jpg';
import './Register.css';

const Register = () => {
   
    const [formData, setFormData] = useState({
        Name: '',
        Username: '',
        MobileNo: '',
        Birth: '',
        Email: '',
        Password: '',   
        Address: '',
        Role: '',
        professional: '',
        Experience: '',
        Profile:'',
       
    });

    if (formData.Role !== 'professional') {
        formData.professional = 'user';
        formData.Experience = '0';
    }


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
            const response = await fetch("https://localhost:7182/api/Workzone/Register", {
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
            if (!formData.Role) {
                alert("Please select a role");
                return;
            }
            if (result.redirectUrl) {
                window.location.href = result.redirectUrl;
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div className="backimg">
            <div className="image">
                {/* <img src={bglog} alt="User Icon" /> */}
            </div>

            <div className="Reg-container">
                <h2>Register</h2>
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="reg-input-group">
                        <label>Name: </label>
                        <input type="text" name="Name" value={formData.Name} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>Username: </label>
                        <input type="text" name="Username" value={formData.Username} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>MobileNo: </label>
                        <input type="text" name="MobileNo" value={formData.MobileNo} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>Date of Birth: </label>
                        <input type="date" name="Birth" value={formData.Birth} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>Email: </label>
                        <input type="email" name="Email" value={formData.Email} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>Password: </label>
                        <input type="password" name="Password" value={formData.Password} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>Address: </label>
                        <input type="text" name="Address" value={formData.Address} onChange={handleChange} />
                    </div>

                    <div className="reg-input-group">
                        <label>Role:</label>
                        <select id="role" name="Role" value={formData.Role} onChange={handleChange}>
                            <option value="">-- Select Role --</option>
                            <option value="User">User</option>
                            <option value="Admin">Admin</option>
                            <option value="professional">professional</option>
                        </select>
                    </div>

                    {formData.Role === 'professional' && (
                        <div id="professionalFields">
                            <div className="reg-input-group">
                                <label>Work Name:</label>
                                <input
                                    type="text"
                                    id="professional"
                                    name="professional"
                                    value={formData.professional}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="reg-input-group">
                                <label>Experience:</label>
                                <input
                                    type="number"
                                    id="Experience"
                                    name="Experience"
                                    placeholder="0 Years"
                                    value={formData.Experience}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="reg-input-group">
                                <label>Profile:</label>
                                <input
                                    type="file"
                                    name="Profile"
                                    value={formData.Profile}
                                    onChange={handleChange}
                                />
                            </div>

                        </div>
                    )}

                    <div className="btn">
                        <button type="submit">Register</button>
                    </div>

                    <div className="para">
                        <p>You already registered? Go to <a href='/Signin'>Sign in</a> page</p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;

