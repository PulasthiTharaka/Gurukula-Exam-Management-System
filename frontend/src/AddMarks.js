import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import { Link } from 'react-router-dom'
import swal from 'sweetalert';


function AddEMarks() {



    const [sid, setSid] = useState("")
    const [smarks, setSmarks] = useState("")
    const history = useHistory("")


    async function addMarks() {


if(sid.length==0 || smarks.length==0){

    alert("Field is Empty");

}else if(isNaN(smarks)){

    alert("invalid Mark");

}else{

    
        let item = { sid, smarks }
        console.warn(item)

        let result = await fetch(API_URL + "/api/addMarks", {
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

        history.push("/smarks")

    }

}

    return (

        <>
      
            <div>
                <div className="backsquremarks">
                <img src="img/11.jpg" className="regimgmark1"/>
                </div>
            <div className="addmarkpage">
            <img src="img/22.jpg" className="regimgmark"/>
                <h1 className="titlemark">Add Student Marks</h1>
                <input type="text" value={sid} onChange={(e) => setSid(e.target.value)} className="markform1" placeholder="Enter Student ID " /><br /><br /><br />
                <input type="text" value={smarks} onChange={(e) => setSmarks(e.target.value)} className="markform1" placeholder="Enter Marks" /><br /><br />

                <button onClick={addMarks} className="markaddbtn">Add Marks</button>
             
            
            </div>
            <Link to="./allmarks">
            <button className="venrollbtn1">View Marks</button>
            </Link>
            </div>
        </>
    )
}
export default AddEMarks;
