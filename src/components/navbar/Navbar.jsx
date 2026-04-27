import "./navbar.scss"
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { useEffect, useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    console.log(window.pageYOffset) 
    // window.onscroll =()=>{
    //   setIsScrolled(window.pageYOffset === 0 ? false :  true)
    //   return()=>(window.onscroll = null)
    // }
    useEffect(()=>{
        const handleScroll=()=>{
            setIsScrolled(window.pageYOffset !== 0)
        }
        window.addEventListener('scroll', handleScroll)

        return()=>{
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])
    const handleOpen=()=>{
        setIsOpen(prev=>!prev)
    }
  return (
    <div className={isScrolled? "navbar scrolled" : "navbar"}>
        <div className="container">
            <div className="logo">

                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png" alt="" />
                <input type="checkbox" id="menu-bar" />
                <label htmlFor="menu-bar" onClick={handleOpen}>
                    {isOpen? <CloseOutlinedIcon className="label-icon"/> : <MenuIcon className="label-icon"/>}
                </label>
            </div>
            <div className={isOpen ? "left open":"left "}>
                <span>homepage</span>
                <span>series</span>
                <span>movies</span>
                <span>new & popular</span>
                <span>myList</span>
            </div>
            <div className="right">
                <SearchIcon className="icon"/>
                <span>Kid</span>
                <NotificationsIcon className="icon"/>
                <img src="https://images.pexels.com/photos/6899260/pexels-photo-6899260.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=500" alt="" />
                
                <div className="profile">
                    <ArrowDropDownIcon className="icon"/>
                    <div className="options">
                        <span>settings</span>
                        <span>LogOut</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
