
import PropTypes from "prop-types"
const OneofSample = (props) => {
    const{color}=props;
    return (
        <div style={{backgroundColor:color, padding:"24px", color:"white", border:"10px", borderRadius:"30px" }}>
            this cp ha bg color {color}
        </div>
    )
}

OneofSample.prototype={
    color:PropTypes.oneOf(["red","green","yellow"]).isRequired
}
export default OneofSample
