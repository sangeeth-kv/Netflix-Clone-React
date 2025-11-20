import SVGComponent from "./Svg/SvgComponent"
import "./Header.css"
import NavList from "./Navlist/NavlLst"

const Header=()=>{
    return(
        <header className="header">
            <div className="header-inner">
                <SVGComponent className="logo"/>
                <NavList/>
            </div>
        </header>
    )
}

export default Header