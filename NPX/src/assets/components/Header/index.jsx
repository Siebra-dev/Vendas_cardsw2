import { Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import '.Header.css';

export default function Header(){
    return (
        <header className="header">
            <link to='/' className='logo'>
                <span className='logo-n'>N</span>
                <span className='logo-p'>P</span>
                <span className='logo-x'>X</span>
            </link>



        </header>
    )
}