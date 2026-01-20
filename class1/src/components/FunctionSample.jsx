import PropTypes from "prop-types"


const FunctionSample = (props) => {
    const{handleclick}=props;
    return (
        <div>
            <p>this is function component </p>
            <button onClick={handleclick}> click me</button>
        </div>
    )
}
FunctionSample.prototype={
    handleclick:PropTypes.func.isRequired,
}

export default FunctionSample
