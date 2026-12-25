import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';
import './form.css';
import { Link } from 'react-router-dom'

function Grading() {

    const [data, setData] = useState([]);
    useEffect(() => {
        getData();

    }, [])

    async function getData() {
        let result = await fetch(API_URL + "/api/getNewmarks");
        result = await result.json();
        setData(result)
    }




    return (
        <div>
         
            <h1 className="text2">Results</h1>
            <div className="div2">
            <div  className="div3"></div>
            <div  className="div4"></div>
            <div  className="div5"></div>
            <div  className="div6"></div>
            <div  className="div7"></div>
            <div  className="div8"></div>
            <div  className="div9">
            <br /><br />
                <h4 className="t1">1</h4>
                <h4 className="t1">2</h4>
                <h4 className="t1">3</h4>
                <h4 className="t1">4</h4>
                <h4 className="t1">5</h4>
                <h4 className="t1">6</h4>
                <h4 className="t1">7</h4>
                <h4 className="t1">8</h4>
                <h4 className="t1">9</h4>
                <h4 className="t1">10</h4>

            </div>
            <div  className="div10"></div>
            
            <img src="img/8.png" className="regimg3"/>
            <img src="img/5.png" className="regimg4"/>
            <img src="img/6.png" className="regimg5"/>
                <table className="table1">
               
                    <tr >
                    <th ><h1  className="cols1">Grade</h1></th>
                    <th ><h1  className="cols2">StudentId</h1></th>
                    <th ><h1  className="cols3">Marks</h1></th>

                    </tr>
                    {
                        data.map((item) =>
                            <tr>

                        <td></td>
                        <td><h1  className="cols2">{item.sid}</h1></td>
                        <td><h1  className="cols3">{item.smarks}</h1></td>
                                

                            </tr>
                        )
                    }
                </table>
                <Link to="/markspdf">
                <button  className="button4">Download</button>
                </Link>
            </div>
            <div className="whitebox"></div>
        </div>
        
    )
}
export default Grading
