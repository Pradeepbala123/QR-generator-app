
import LearnComponents from "./components/LearnComponents";

import Header from "./components/header";
import ChildComponents from "./components/ChildComponents";
import Student from "./components/Student";
import ArraySample from "./components/ArraySample";
import OneofSample from "./components/OneofSample";
import MultitypeComponent from "./components/MultitypeComponent";
import FunctionSample from "./components/FunctionSample";
import "./css/App.css"
function App() {
  const items=[
   { id:1 , name:"item1"},
   { id:2 , name:"item1"},
   { id:2 , name:"item1"},

]
const handleclick=()=>{
  alert("Button Clicked !");
}
 
  return (
   <>
    <div>Pradeep react start</div>
   <LearnComponents/>
  

 
 <Header/> 

 <Student  name="pradeep" age={20} isMarried={true}/>
<Student  name="ram" age={22} isMarried={false}/>
<Student  name="sam" age={22} isMarried={false}/>
<Student  />

<ChildComponents>
  <p>this is 1</p>
  <p>this is 2</p>
  <p>this is 3</p>
</ChildComponents> 
 <ArraySample items={items}/> 
 <OneofSample color="red"/>
 <MultitypeComponent value="hellow"/>
<MultitypeComponent value={55}/>
<MultitypeComponent value={true}/> 
<div>
  <h2>Parent Component</h2>
  <FunctionSample handleclick={handleclick}/>
</div>


   </>
  );
}

export default App;
