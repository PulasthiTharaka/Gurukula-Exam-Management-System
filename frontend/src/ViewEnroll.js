import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';
import './enroll.css';
import { Link } from 'react-router-dom'

function ViewEnroll() {

    const [data, setData] = useState([]);
    useEffect(async () => {
        let result = await fetch(API_URL + "/api/getEnroll");
        result = await result.json();
        setData(result)

    }, [])


    async function deleteOperation(id) {

        let result = await fetch(API_URL + "/api/deleteEnroll/" + id, {
            method: 'DELETE'
        });
        result = await result.json();
        console.warn(result)
        getData();
    }

    async function getData() {
        let result = await fetch(API_URL + "/api/getEnroll");
        result = await result.json();
        setData(result)
    }

    async function searchEnrolls(key) {
        console.warn(key)

        let result = await fetch(API_URL + "/api/searchEnroll/" + key);

        result = await result.json();

        console.warn(result)

        setData(result)

    }

    return (
        <div>
           

            <h1 className="textallMarks1"><span style={{color:" rgb(0, 27, 85)"}}>Manage </span>Enroll</h1>
           
            <input type="text" onChange={(e) => searchEnrolls(e.target.value)} className="search12" placeholder="Enter Batch ID" /><br />

            <div className="viewenroll">
            
                <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th className="ecoll">ID</th>
                        <th className="">Batch ID</th>
                        <th className="">Exam ID</th>
                        <th className="">Operations</th>

                    </tr>
               </thead>
               <tbody>
                    {
                        data.map((item) =>
                            <tr>

                                <td className="ecoll" >{item.id}</td>
                                <td className="">{item.sid}</td>
                                <td className="">{item.eid}</td>

                                <td className=""><span  onClick={() => deleteOperation(item.id)} className="deleteview">Delete</span>
                                    <Link to={"update/" + item.id}>
                                        <span  className="updateview" >Update</span>
                                    </Link>
                                </td>

                            </tr>
                        )
                    }
                     </tbody>
                </table>
            </div>

      <Link to="./add">
                <button className="printbutton2">Add New</button>
            </Link>


             <Link to="./enrollpdf">
                <button  className="printbutton3">Print PDF</button>
            </Link>

        </div>
    )
}
export default ViewEnroll
