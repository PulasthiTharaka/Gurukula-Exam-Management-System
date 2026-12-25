import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import swal from 'sweetalert';

function EnrollExam() {

    const [sid, setSid] = useState("")
    const [eid, setEid] = useState("")
    const history = useHistory("")

    async function enrollExam() {

        console.warn(sid, eid)
        let item = { sid, eid }
    

        let result = await fetch(API_URL + "/api/enrollExam",{

            method:'POST',

            headers:{

                "Content-Type":"application/json",

                "Accept":"application/json"

            },

            body:JSON.stringify(item)           

        });



        result = await result.json();

        let res = localStorage.getItem("user-info");

        

        if(sid.length==0 || eid.length==0){

             swal("Warning","Please Enter a Batch ID & a Exam ID","warning");

        }

        else if(JSON.stringify(result.error)){

            swal("Warning",JSON.stringify(result.error),"warning");

        }

        else{

            localStorage.setItem("user-info", JSON.stringify(result))

            history.push("/exams");

        }       

    }

    return (
        <div>
        
         
            <div className="enrolldiv">
            <div className="backEnroll">
            <img src="img/9.png" className="enrollimg"/>
            </div>
            <div className="addenroll">
                
                <img src="img/22.jpg" className="loginImgenroll"/>
                <h1 className="enrollText">Examination </h1>
                <input type="text"  onChange={(e) => setSid(e.target.value)} className="formlogin1" placeholder="Enter Batch ID " /><br /><br/>
                <input type="password" onChange={(e) => setEid(e.target.value)} className="formlogin1" placeholder="Enter Exam ID" /><br /><br />
                <button onClick={enrollExam} className="enrollbtn">Attempt Now</button>

            </div>
            
            </div>


        </div>
    )
}
export default EnrollExam
