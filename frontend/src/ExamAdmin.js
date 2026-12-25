import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import './form.css';
import { useHistory } from 'react-router-dom'
import { Link } from 'react-router-dom'
import swal from 'sweetalert';

function ExamAdmin() {

    const [batch, setBatch] = useState("");
    const [title, setTitle] = useState("");
    const [time, setTime] = useState("");
    const [duration, setDuration] = useState("");
    const [files, setFiles] = useState("");
    const history = useHistory("")

    async function addPapers() {


        if(batch.length==0 || title.length==0 || time.length==0 || duration.length==0){
            alert("Field is Empty")

        }else if(!isNaN(title)){

            alert("Invalid Title !")

        }else {
        console.warn(batch, title, time, duration, files)
        const formData = new FormData();
        formData.append('batch', batch);
        formData.append('title', title);
        formData.append('time', time);
        formData.append('duration', duration);
        formData.append('files', files);

        let result = await fetch(API_URL + "/api/addPapers", {
            method: 'POST',
            body: formData

        });

        swal({
            title: "Done!",
            text: "Added Successfully",
            icon: "success",
            button: "Ok",
        });
    }
    }


    return (
        <div>
          
            <h1 className="text1">Examinations</h1>
           <div className="div1">
           
           <img src="img/4.png" className="regimg1"/>
           
            <div className="form1"><br />
            
                <label className="name">Batch:</label><br/>
                <input type="text" onChange={(e) => setBatch(e.target.value)} className="form" placeholder="Enter Batch " /><br /><br />
                <label className="name">Title:</label><br/> 
                <input type="text" onChange={(e) => setTitle(e.target.value)} className="form" placeholder="Enter Title" /><br /><br />
                <label className="name">Time:</label><br/>
                <input type="text" onChange={(e) => setTime(e.target.value)} className="form" placeholder="Enter Time " /><br /><br />
                <label className="name">Duration:</label><br/>
                <input type="text" onChange={(e) => setDuration(e.target.value)} className="form" placeholder="Enter Time Duration" /><br /><br />
                <label className="name">Paper:</label><br/>
                <input type="file" onChange={(e) => setFiles(e.target.files[0])} className="form"  placeholder="Enter Exam ID" /><br /><br />
                <button onClick={addPapers} className="button1">Add Paper</button>

    

                <Link to="/exam">
                <button  className="button2">Update</button>
                </Link>

                <Link to="/exam">
                <button  className="button3">Delete</button>
                </Link>

            </div>
            </div>
            
        </div>
    )
}
export default ExamAdmin
