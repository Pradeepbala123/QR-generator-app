import PropTypes from "prop-types"

PropTypes
const userData=[
   {
      name:"james",
       city: "newyork " ,
      online:true,
      decription:"front-end-developer",
       skills:["ui/ux", "html", 
               "css","java","react","node" ],
               profile:"images/img1.png"
   },
      {
      name:"james",
       city: "newyork " ,
         online:true,
      decription:"front-end-developer",
       skills:["ui/ux", "html", 
               "css","java","react","node" ],
               profile:"images/img2.jpg"
   },
      {
      name:"james",
       city: "newyork " ,
         online:false,
      decription:"front-end-developer",
       skills:["ui/ux", "html", 
               "css","java","react","node" ],
            profile:"images/img3.png"
   }
]
function User(props){
   return (<div className="card-container">
     <span className={props.online?"pro online":"pro offline"}> {props.online?"online":"offline"}</span>
  <img src={props.profile} alt="" style={{ width: "150px", height: "150px",borderRadius:"100px" , border:"1px"}} />
     
     <h3>{props.name}</h3>
     <h3>{props.city}</h3>
     <p>{props.description}</p>
     <div className="btn">
        <button className="primary">message</button>
        <button className="primary-outline">following</button>
     </div>
<div className="skills">
    <h6>Skills</h6>
    <ul>
       {props.skills.map((skill,index)=>(<li key={index}>
{skill}
       </li>))}
    </ul>
</div>

   </div>
   )
}
const UserCard = (props) => {
    return (
     
            <>
            {
               userData.map((user,index)=>(
                  <User key={index} 
                  name={user.name}
                  city={user.city}
                  description={user.decription}
                  online={user.online}
                  skills={user.skills}
                  profile={user.profile}

                 

                  />
               ))
            }
            </>
                
           
    
    )
}
User.PropTypes={
   name:PropTypes.string.isRequired,
   city:PropTypes.string.isRequired,
   description:PropTypes.string.isRequired,
   skills:PropTypes.arrayOf(PropTypes.string).isRequired,
   online:PropTypes.bool.isRequired,
   profile:PropTypes.string.isRequired,
}
// // User name="james" city= "newyork " decription="front-end-developer" skills={["ui/ux", "html", 
//                "css","java","react","node" ]} 
//                online={false}

export default UserCard
