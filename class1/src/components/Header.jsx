// import React from "react";
// export const Header = ()=>{
//     return React.createElement("div",null,
//         React.createElement("h1",{ className:"bannertext"},"hi pradeep"),
//             React.createElement("p",{ className:"slogan"},"Learn smart"));
// };

const Header = (props) => {
    let customCSS="code";
    const isloggedIn=false;
    const greetings = isloggedIn ? <p>welcome</p> : <p>please login</p>;
    const items=["i1","i2","i3","i4"];
    return (
       <>
       <div>
        <h1 className="bannertext"> hi pradeep </h1>
        <p className="slogan">Learn smart</p>
        {/* javascript exp */}
        <p className={customCSS} style={{
            fontSize:'25px', fontStyle:"italic"
        }}>23+33={23+33}</p>


        {/* jsx condition rendering */}
         {greetings}


         {/* jsx with list */}
         <ul>{items.map((item,index)=>(<li key={index}>{item}</li>))}
            
         </ul>

       </div>
       </>
    )
}

export default Header
