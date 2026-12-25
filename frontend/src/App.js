import './App.css'
import './form.css';
import './exam.css';
import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom'
import AddEnroll from './AddEnroll'
import EnrollExam from './EnrollExam'
import UpdateEnroll from './UpdateEnroll'
import Examination from './Examination'
import ExamAdmin from './ExamAdmin'
import AddEMarks from './AddMarks'
import Grading from './Grading'
import Sidebar from "./components/Sidebar";
import ViewEnroll from './ViewEnroll'
import ExamStudent from './ExamStudent'
import UpdateExam from './UpdateExam'
import AllMarks from './AllMarks'
import UpdateMarks from './UpdateMarks'

import Markspdf from './Markspdf'
import PdfEnroll from './PdfEnroll'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Sidebar />
        <Switch>
          <Route exact path="/">
            <Redirect to="/enroll" />
          </Route>

          <Route path="/add">
            <AddEnroll />
          </Route>

          <Route path="/enroll">
            <EnrollExam />
          </Route>

          <Route path="/update/:id">
            <UpdateEnroll />
          </Route>

          <Route path="/exam">

            <Examination />
          </Route>

          <Route path="/eadmin">
            <ExamAdmin />
          </Route>

          <Route path="/smarks">
            <AddEMarks />
          </Route>

          <Route path="/grade">
            <Grading />
          </Route>

          <Route path="/viewe">
            <ViewEnroll />
          </Route>

          <Route path="/exams">
            <ExamStudent />
          </Route>

          <Route path="/updates/:id">
            <UpdateExam />
          </Route>

          <Route path="/updatem/:id">
            <UpdateMarks />
          </Route>

          <Route path="/allmarks">
            <AllMarks />
          </Route>

          <Route path="/markspdf">
            <Markspdf />
          </Route>
         

          <Route path="/enrollpdf">
            <PdfEnroll />
          </Route>

        </Switch>

      </BrowserRouter>
    </div>
  );
}

export default App;
