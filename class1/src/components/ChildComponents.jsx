
import PropTypes from "prop-types"

const ChildComponents = (props) => {
    return (
        <div>
            {props.children}
        </div>
    )
}

ChildComponents.prototype={
    children:PropTypes.array,
}
export default ChildComponents
