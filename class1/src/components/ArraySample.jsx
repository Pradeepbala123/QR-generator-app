
import PropTypes from "prop-types";
const ArraySample = (props) => {
    const{items}=props;
    return (
        <div>
            <h2>list items</h2>
            <ul>
{items.map((item)=>(
    <li key={item.id}>{item.name}</li>
))}
            </ul>
        </div>
    )
}


ArraySample.prototype={
    items:PropTypes.arrayOf(
        PropTypes.shape({
            id:PropTypes.number.isRequired,
            name:PropTypes.string.isRequired,
        })
    ).isRequired,
}
export default ArraySample
