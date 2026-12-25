import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';

import './exam.css';
import { Link } from 'react-router-dom'

function AllMarks() {

    const [data, setData] = useState([]);
    useEffect(() => {
        getData();

    }, [])

    async function getData() {
        let result = await fetch(API_URL + "/api/getMarks");
        result = await result.json();
        setData(result)
    }

    async function deleteOperation(id) {

        let result = await fetch(API_URL + "/api/deleteMarks/" + id, {
            method: 'DELETE'
        });
        result = await result.json();
        console.warn(result)
        getData();
    }

    async function searchMarks(key) {
        console.warn(key)

        let result = await fetch(API_URL + "/api/searchMarks/" + key);

        result = await result.json();

        console.warn(result)

        setData(result)

    }

   

    return (
        <div>
         
         
            <h1 className="textallMarks"><span style={{color:" rgb(0, 27, 85)"}}>Students </span>Marks</h1>
            <input type="text" onChange={(e) => searchMarks(e.target.value)} className="searchAllMarks" placeholder="Search Marks " /><br />

            <div className="divAllMark">
           
          
                <table className="table table-bordered table-striped">
               <thead>
                    <tr >
                    <th ><h1  className="cols111">StudentId</h1></th>
                    <th ><h1  className="cols222">Marks</h1></th>
                    <th ><h1  className="cols333">Operations</h1></th>

                    </tr>
                    </thead>
                    <tbody>
                    {
                        data.map((item) =>
                       
                            <tr>

            
                        <td><h1  className="cols111">{item.sid}</h1></td>
                        <td><h1  className="cols222">{item.smarks}</h1></td>
                        <td className="cols333"><span  onClick={() => deleteOperation(item.id)} className="buttonDelete111">Delete</span>
                                    <Link to={"updatem/" + item.id}>
                                        <span className="buttonSubmit111" >Update</span>
                                    </Link>
                                </td>    

                            </tr>
                            
                        )
                       
                    }
                     </tbody>
                </table>
                
            </div>
              <Link to="./smarks">
                <button className="addnmark">Add New</button>
            </Link>
         
                  <Link to="./markspdf">
                <button  className="printbutton">Print PDF</button>
            </Link>


        </div>
        
    )
}
export default AllMarks
