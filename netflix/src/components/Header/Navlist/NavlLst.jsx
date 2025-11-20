import "./NavList.css";

const NavList = () => {
  return (
    <div className="main-div" >
     <div className="selector-div">
        <select className="selector" name="" id="">
          <option value="">English</option>
          <option value="">Hindi</option>
        </select>
     </div>
     <div className="button-div">
        <button className="signin-btn">Sign In</button>
     </div>
    </div>
  );
};

export default NavList;
