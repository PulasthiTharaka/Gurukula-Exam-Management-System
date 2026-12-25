import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import swal from 'sweetalert';
import './enroll.css';
import { Link } from 'react-router-dom'


function AddEnroll() {

    const [sid, setSid] = useState("")
    const [eid, setEid] = useState("")
    const history = useHistory("")


    async function addEnrolls() {

        

        if(sid.length==0   || eid.length==0) {

            alert("Field is Empty");

        }else if(sid.length>=7 || eid.length>=7){

            alert("Field is Too long");

        }else{
            
            let item = { sid, eid }
        console.warn(item)

        let result = await fetch(API_URL + "/api/addEnroll", {
            method: 'POST',
            body: JSON.stringify(item),
            headers: {
                "Content-Type": 'application/json',
                "Accept": 'application/json'
            }
        })

        result = await result.json()
        localStorage.setItem("user-info", JSON.stringify(result))
        swal({
            title: "Done!",
            text: "Added Successfully",
            icon: "success",
            button: "Ok",
        });


        history.push("/add")
    }
    }

    return (

        <>
           <div>
            <div className="circle1">
            <img src="img/55.png" className="loginImg"/>
            </div>
            <div className="login11">
            <img src="img/22.jpg" className="loginImg1"/>
                <br /><br /><br />
                <h1 className="h1">Add Enroll</h1>
           
                <input type="text" value={sid} onChange={(e) => setSid(e.target.value)} className="formlogin" placeholder="Enter Batch ID " required/><br /><br />
                <input type="text" value={eid} onChange={(e) => setEid(e.target.value)} className="formlogin" placeholder="Enter Exam ID" required/><br /><br />
               
                <button onClick={addEnrolls} className="enrollbtn">Add Enroll</button>
       
            </div>
            
            <Link to="./viewe">
            <button className="venrollbtn">View Enroll</button>
            </Link>
            </div>
        </>
    )
}
export default AddEnroll;
