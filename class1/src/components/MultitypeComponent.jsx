import PropTypes from "prop-types"

PropTypes
const MultitypeComponent = (props) => {
    return (
        <div>
           This value is : {props.value}
        </div>
    )
}
MultitypeComponent.prototype={
    value:PropTypes.oneOfType([PropTypes.number,PropTypes.string,PropTypes.bool]).isRequired
}
export default MultitypeComponent
