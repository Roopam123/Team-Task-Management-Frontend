import { FaSpinner } from "react-icons/fa";

const Loader = () => {
    return (
        <div className="loader-container">
            <FaSpinner className="loader-icon" />
        </div>
    );
};

export default Loader;