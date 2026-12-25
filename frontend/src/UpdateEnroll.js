import { API_URL } from './config';
import { Link, withRouter } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from "axios";
import './enroll.css';

    function UpdateEnroll(props) {
        const [data, setData] = useState({
      
          sid: "",
          eid: "",
        
           
        });
      
        async function getEnrolls() {
          const response = await axios.get(
            API_URL + "/api/getEnrolls/" + props.match.params.id
          );
          setData(response.data);
        }
      
        useEffect(() => {
          getEnrolls();
        }, []);
      
        async function updateEnroll() {
          const response = await axios.put(
            API_URL + "/api/updateEnroll/" + props.match.params.id,
            data
          );
          console.log(response);
          setData(response.data);
          getEnrolls();
          alert("Data has been updated successfully");
        }
      
        function handleInput(e) {
          const { name, value } = e.target;
          const newData = { [name]: value };
          setData({ ...data, ...newData });
        }

    return (
        <div>

        
    <div className="updatebacksqure">
    <img src="../img/12.jpg" className="loginImg1111"/>
    </div>
          <div className="updateEnrollform">
        
        <img src="../img/22.jpg" className="loginImg1"/>
        <h1 className="updateenrolltext">Edit Enrolls</h1>
        <div className="">
        
      <div className="">
  
            <label className="updatelable">Batch ID: </label>
            <input type="text" name="sid" className="updateEnrollform1" placeholder="Batch ID" value={data.sid} onChange={handleInput} /><br />
            <br />
  
            <label className="updatelable" >Examination ID: </label>
            <input type="text" name="eid" className="updateEnrollform1" placeholder="Exam ID" value={data.eid} onChange={handleInput} />
            <br />
      
          
            <button onClick={updateEnroll} className="e_updatebtn">
              Update 
            </button>

           

            </div>
        </div>
        </div>
         <Link to="../viewe">
            <button  className="v_updatebtn">
              ViewEnrolls
            </button></Link>
      </div>
    )
}
export default withRouter(UpdateEnroll)
