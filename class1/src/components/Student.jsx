import PropTypes from "prop-types";


const Student = ({ name = "no name", age = 0, isMarried = false }) => {
  return (
    <div className="student">
      <table>
        <tbody>
          <tr>
            <th>name</th>
            <td>{name}</td>
          </tr>
          <tr>
            <th>age</th>
            <td>{age}</td>
          </tr>
          <tr>
            <th>isMarried</th>
            <td>{isMarried ? "yes" : "no"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isMarried: PropTypes.bool,
};

export default Student;
