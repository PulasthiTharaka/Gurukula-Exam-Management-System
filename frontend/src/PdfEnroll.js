import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';
import './enroll.css';
import { Link } from 'react-router-dom'

function PdfEnroll() {

    const [data, setData] = useState([]);
    useEffect(async () => {
        let result = await fetch(API_URL + "/api/getEnroll");
        result = await result.json();
        setData(result)

    }, [])


   

    async function getData() {
        let result = await fetch(API_URL + "/api/getEnroll");
        result = await result.json();
        setData(result)
    }

    
    function printPage(){
        window.print();

      }


    return (
        <div className="r-pdf">

           
            <div className="viewenroll">
            
                <table className="table table-bordered table-striped">
                <thead>
                    <tr>
                        <th className="ecoll">ID</th>
                        <th className="">Batch ID</th>
                        <th className="">Exam ID</th>
                   

                    </tr>
               </thead>
               <tbody>
                    {
                        data.map((item) =>
                            <tr>

                                <td className="ecoll" >{item.id}</td>
                                <td className="">{item.sid}</td>
                                <td className="">{item.eid}</td>

                               

                            </tr>
                        )
                    }
                     </tbody>
                </table>
            </div>

                
             <button className="printbutton1" onClick={printPage}>Generate Report</button>
     
        </div>
    )
}
export default PdfEnroll
