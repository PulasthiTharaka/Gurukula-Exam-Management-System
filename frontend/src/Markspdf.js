import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';

import './exam.css';
import { Link } from 'react-router-dom'

function Markspdf() {

    const [data, setData] = useState([]);
    useEffect(() => {
        getData();

    }, [])

    async function getData() {
        let result = await fetch(API_URL + "/api/getMarks");
        result = await result.json();
        setData(result)
    }

   
    function printPage(){
        window.print();

      }


    return (
        <div className="r-pdf">
         
         
            <div className="divAllMark">
           
          
                <table className="table table-bordered table-striped">
               <thead>
                    <tr >
                    <th ><h1  className="cols111">StudentId</h1></th>
                    <th ><h1  className="cols222">Marks</h1></th>

                    </tr>
                    </thead>
                    <tbody>
                    {
                        data.map((item) =>
                       
                            <tr>

            
                        <td><h1  className="cols111">{item.sid}</h1></td>
                        <td><h1  className="cols222">{item.smarks}</h1></td>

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
export default  Markspdf
