import { API_URL } from './config';
import { Link,withRouter } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import './enroll.css';

function UpdateMarks(props) {
  const [data, setData] = useState({

    sid: "",
    smarks: "",
   
     
  }); 

  async function getMark() {
    const response = await axios.get(
      API_URL + "/api/getMark/" + props.match.params.id
    );
    setData(response.data);
  }

  useEffect(() => {
    getMark();
  }, []);

  async function updateMark() {
    const response = await axios.put(
      API_URL + "/api/updateMark/" + props.match.params.id,
      data
    );
    console.log(response);
    setData(response.data);
    getMark();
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
    <img src="../img/3.jpeg" className="loginImg1111"/>
    </div>
          

      <div className="updateEnrollform">

      <img src="../img/22.jpg" className="loginImg1"/>
     
       <h1 className="updateenrolltext">Edit Marks</h1>
    <div className="">

          <label className="updatelable">Student ID : </label>
          <input type="text" name="sid" className="updateEnrollform1" placeholder="Student ID" value={data.sid} onChange={handleInput} /><br/><br/>
          <br />

          <label className="updatelable" >Marks : </label>
          <input type="text" name="smarks" className="updateEnrollform1" placeholder="Marks" value={data.smarks} onChange={handleInput} />
          <br />
         
          <button onClick={updateMark} className="e_updatebtn">
            Update 
          </button>
          </div>
      </div>
       <Link to="../allmarks">
            <button  className="v_updatebtn">
              View Marks
            </button></Link>
    </div>
  );
}

export default withRouter(UpdateMarks);
