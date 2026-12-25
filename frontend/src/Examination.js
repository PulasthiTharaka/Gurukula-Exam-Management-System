import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';
import './exam.css';
import { Link } from 'react-router-dom'

function Examination() {

    const [data, setData] = useState([]);
    useEffect(() => {
        getData();

    }, [])


    async function deleteOperation(id) {

        let result = await fetch(API_URL + "/api/deletePapers/" + id, {
            method: 'DELETE'
        });
        result = await result.json();
        console.warn(result)
        getData();
    }

    async function getData() {
        let result = await fetch(API_URL + "/api/getPaper");
        result = await result.json();
        setData(result)
    }

    async function searchPapers(key) {
        console.warn(key)

        let result = await fetch(API_URL + "/api/searchPapers/" + key);

        result = await result.json();

        console.warn(result)

        setData(result)

    }


    return (
        <div>
         

            <h1 className="textallMarks11"><span style={{color:" rgb(0, 27, 85)"}}>Manage </span>Examinations</h1>
          
            <input type="text" onChange={(e) => searchPapers(e.target.value)} className="searchexam" placeholder="Search Title" /><br />

            <div className="examdiv">
                <table className="table table-bordered table-striped">
<thead>

                    <tr>
                        <th>ID</th>
                        <th>Batch</th>
                        <th>Title</th>
                        <th>Time</th>
                        <th>Duration</th>
                        <th>Pdf</th>
                        <th>Operations</th>
                    </tr></thead>

                    <tbody>
                    {
                        data.map((item) =>
                            <tr>

                                <td>{item.id}</td>
                                <td>{item.batch}</td>
                                <td>{item.title}</td>
                                <td>{item.time}</td>
                                <td>{item.duration}</td>
                               {/* <td><img style={{ width: 100 }} src={API_URL + "/" + item.files} /></td>*/}
                               <td><img src="img/5.png" className="regimgpdf" alt="PDF"/></td>
                                <td><span  onClick={() => deleteOperation(item.id)} className="buttonDelete11">Delete</span>
                                    <Link to={"updates/" + item.id}>
                                        <span className="buttonSubmit11" >Update</span>
                                    </Link>
                                </td>

                            </tr>
                        )
                    }
                    </tbody>
                </table>
            </div>

               <Link to="./eadmin">
                <button className="printbutton4">Add New</button>
            </Link>
        </div>
    )
}
export default Examination
