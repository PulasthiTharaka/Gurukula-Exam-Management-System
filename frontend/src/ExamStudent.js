import { API_URL } from './config';
import React, { useState, useEffect } from 'react'
import { Table } from 'react-bootstrap'
import './App.css';
import { useHistory } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './exam.css';
import './enroll.css';

function ExamStudent() {

    const [data, setData] = useState([]);
    useEffect(async () => {
        let result = await fetch(API_URL + "/api/viewPaper");
        result = await result.json();
        setData(result)

    }, [])


    async function searchPapers(key) {
        console.warn(key)

        let result = await fetch(API_URL + "/api/searchPapers/" + key);

        result = await result.json();

        console.warn(result)

        setData(result)

    }

    const [sid, setSid] = useState("");
    const [sfiles, setFiles] = useState("");
    const history = useHistory("")

    async function addAnswerPdf() {

        if(sid.length==0) {

            alert("Field is Empty");

        }else{

        console.warn(sid, sfiles)
        const formData = new FormData();
        formData.append('sid', sid);
        formData.append('sfiles', sfiles);

        let result = await fetch(API_URL + "/api/addAnswerPdf", {
            method: 'POST',
            body: formData

        });

        alert("Submit Successfully")

    }

}


    return (
        <div>
       

            <h1 className="topic">Examinations</h1>
            <input type="text" onChange={(e) => searchPapers(e.target.value)} className="search123" placeholder="Enter Title Name" /><br />

            <div className="dive">
            
                <div className="container1">
                <table className="table table-bordered table-striped">
                   <thead>
                    <tr>
                    
                        <th className="c1">Batch</th>
                        <th className="c2">Title</th>
                        <th className="c3">Time</th>
                        <th className="c4">Duration</th>
                        <th className="c5">Pdf</th>

                    </tr></thead><tbody>
                    {
                        data.map((item) =>
                            <tr>
                                <td className="c1">{item.batch}</td>
                                <td className="c2">{item.title}</td>
                                <td className="c3">{item.time}</td>
                                <td className="c4">{item.duration}</td>
                                <td>

                                <a  className="buttonSubmit123" href={`${API_URL}/storage/${item.files.replace('public','')}`}>Download</a>

                                </td>


                            </tr>
                        )
                    }
                    </tbody>
                </table>
               
                </div>
                <h1 className="topic1">Upload Your Answer</h1>
                <input type="text" onChange={(e) => setSid(e.target.value)} className="form5"  placeholder="Enter Student ID" /><br /><br /><br />
                <input type="file"  onChange={(e) => setFiles(e.target.files[0])} className="form5"  placeholder="Enter Exam ID" /><br /><br />
                <button onClick={addAnswerPdf} className="buttonSubmit1234">Submit</button>
               
            </div>
           

        </div>
    )
}
export default ExamStudent
