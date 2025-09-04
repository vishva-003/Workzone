import axios from 'axios';
import React, { useEffect, useState } from 'react'
import './Booking.css'

const Booking = () => {
    const [datas, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("https://localhost:7182/api/Workzone");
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
        <div className="table_body">
            <table  cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Mobile NO</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Birth</th>
                        <th>Role</th>
                        <th>Professional</th>
                        <th>Experience</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {datas.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.username}</td>
                            <td>{item.mobileNo}</td>
                            <td>{item.email}</td>
                            <td>{item.address}</td>
                            <td>{item.birth}</td>
                            <td>{item.role}</td>
                            <td>{item.professional}</td>
                            <td>{item.experience}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
};

export default Booking