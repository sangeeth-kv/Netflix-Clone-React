import "./Banner.css";
function Banner() {
  return (
    <div className="banner-div">
      <div className="banner-contents-heading">
        <h2>
          Unlimited movies,
          <br />
          shows, and more.
        </h2>
        <h6 className="offertext"> Starts at 149.Cancel at anytime.</h6>
      </div>
      <div className="header-contents-sub">
        Ready to watch? Enter your email to create or restart your membership.
      </div>
      <div className="header-contents-inputs">
        <input type="text" className="input-field" placeholder="Email address" />
        <button>Get Started</button>
      </div>
    </div>
  );
}

export default Banner;
