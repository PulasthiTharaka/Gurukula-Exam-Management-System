import { API_URL } from './config';
import { Link,withRouter } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function UpdateExam(props) {
  const [data, setData] = useState({

    batch: "",
    title: "",
    time: "",
    duration: "",
    files: "",
     
  }); 

  async function getPapers() {
    const response = await axios.get(
      API_URL + "/api/getPapers/" + props.match.params.id
    );
    setData(response.data);
  }

  useEffect(() => {
    getPapers();
  }, []);

  async function updatePaper() {
    const response = await axios.put(
      API_URL + "/api/updatePaper/" + props.match.params.id,
      data
    );
    console.log(response);
    setData(response.data);
    getPapers();
    alert("Data has been updated successfully");
  }

  function handleInput(e) {
    const { name, value } = e.target;
    const newData = { [name]: value };
    setData({ ...data, ...newData });
  }

  return (

    <div>
  
<div className="backsqureupdatexam">

<img src="../img/55.png" className="regimgupdateexam1"/>

</div>
      <div className="updateexamdiv">
     
        <img src="/img/22.jpg" className="updateexamimg" />
        <img src="../img/5.png" className="regimgupdateexam"/>
        <h1 className="titleupdatexam">Edit Marking scheme</h1>
    <div className="container2">

          <label className="examupdatelable">Batch: </label>
          <input type="text" name="batch" className="examupdateform" placeholder="Batch" value={data.batch} onChange={handleInput} />
          <br /> <br />

          <label className="examupdatelable" >Description: </label>
          <input type="text" name="title" className="examupdateform" placeholder="Description" value={data.title} onChange={handleInput} />
          <br /> <br />
          <label className="examupdatelable">Class category: </label>
          <input type="text" name="time" className="examupdateform" placeholder="Class category" value={data.time} onChange={handleInput} />
          <br /> <br />
          <label className="examupdatelable">Date: </label>
          <input type="text" name="duration" className="examupdateform" placeholder="Date" value={data.duration} onChange={handleInput} />
          <br /> <br />
          <label className="examupdatelable">Marking scheme: </label>
          <input type="file" name="files" className="examupdateform" placeholder="File_path" />
          <img style={{width:100, position:"absolute", marginTop:250, left:135.25}} src={API_URL + "/"+data.files} />
          <br /> <br />
          <button onClick={updatePaper} className="updateexambtn">
            Update Details
          </button>
          </div>
      </div>
      <Link to="../exam">
            <button  className="v_updatebtn">
              View Papers
            </button></Link>
    </div>
  );
}

export default withRouter(UpdateExam);
