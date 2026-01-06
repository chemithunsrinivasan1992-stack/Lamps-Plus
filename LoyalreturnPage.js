import React, { useState } from "react";
import "./master.css";
const ProductDetailPage = ({ persona }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [expandedFaq, setExpandedFaq] = useState(null);



    return (
        <div className="pdp">
            <div className="top-banner">
                <div className="container">
                    <ul className="details">
                        <li><a href="#">STORE</a></li>
                        <li><a href="#">PROS</a></li>
                        <li><a href="#">SIGN IN</a></li>
                        <li><a href="#">CONTACT US</a></li>
                    </ul>
                </div>

            </div>
            <header>
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <a href="#" className="logo">LAMPS PLUS</a>
                        </div>
                        <div className="col-md-6">
                            <input type="text" className="form-control input-box" placeholder="Search Products Here..." />
                        </div>

                        <div className="col-md-3" >
                            <span className="btn btn-link" style={{ marginTop: "25px", fontSize: "13px", textDecoration: "none", color: "#000" }}>
                                <span class="glyphicon glyphicon-file"></span>SAVED</span>
                            <span className="btn btn-link" style={{ marginTop: "25px", fontSize: "13px", textDecoration: "none", color: "#000" }}>
                                <span class="glyphicon glyphicon-shopping-cart"></span>CART
                            </span>
                        </div>

                    </div>
                    <div className="row">
                        <nav className="m-top">
                            <ul>
                                <li><a href="#">Ceiling Lights</a></li>
                                <li><a href="#">Lamps</a></li>
                                <li><a href="#">Ceiling Fans</a></li>
                                <li><a href="#">Outdoor Lights</a></li>
                                <li><a href="#">Wall Lights</a></li>
                                <li><a href="#">Decor</a></li>
                                <li><a href="#">Furniture</a></li>
                                <li><a href="#">Trending</a></li>
                                <li><a href="#">Inspiration</a></li>
                                <li><a href="#">Sale</a></li>
                            </ul>
                        </nav>
                    </div>

                </div>


            </header>
            <div className="container">
                <div className="row">
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb">
                            <li class="breadcrumb-item"><a href="#" style={{ fontSize: "14px", textDecoration: "none", color: "#000" }}>Home</a></li>
                            <li class="breadcrumb-item"><a href="#" style={{ fontSize: "14px", textDecoration: "none", color: "#000" }}>Ceiling Fans</a></li>
                            <li class="breadcrumb-item active" aria-current="page" style={{ marginTop: "3px", fontSize: "14px", textDecoration: "none", color: "#000" }}>
                                Style #4376G
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <div className="image-holder">
                            <img src="assets/fan.jpg" alt="prod-image" style={{ width: "100%", height: "auto" }} />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="badge">MOST POPULAR</div>
                        <br></br>
                        <h1>
                            52" Casa Delta DC Soft Brass CCT LED Ceiling Fan with Remote
                        </h1>
                        <p>Reviews : 12</p>
                        <div className="btn btn-link"
                            style={{ fontSize: "15px", color: "#000", padding: "0px" }}>
                            Casa Vieja DELTA Brass - Antique Brass Collection
                        </div><br />
                        <div style={{ fontSize: "30px" }}><strong>$449.99</strong></div><br />
                        <div>
                            Starting at $42.99/momonth or as low as 0% APR with PayPal Learn moreLearn more
                        </div><br />
                        <div>Free Shipping</div>
                        <div>
                             <span class="glyphicon glyphicon-shopping-cart"></span> Arrives Jan 6 to Jan 12.
                            <span className="btn btn-link" style={{ color: "#c00" }}>
                                Add Zip/Postal Code for Delivery Date
                            </span>
                        </div>
                        <br />
                        <div className="row">
                            <div className="col-md-1">
                                <button className="btn btn-info" style={{ background: "#fff", border: "1px solid #ddd",color:"#333" }}>1</button>
                            </div>
                            <div className="col-md-3">
                                <button className="btn btn-primary" style={{ background: "#c00", border: "1px solid #c00" }}>ADD TO BAG</button>
                            </div>
                            <div className="col-md-1">
                                <button className="btn btn-info" style={{ background: "#fff", border: "1px solid #ddd",color:"#333" }}>SAVE</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <p className="info-box">This indoor rated ceiling fan includes an integrated LED module and hand-held remote control.</p>
                    </div>
                    <div className="row">
                        <div className="col-md-6 col-sm-6 col-xs-12">
                            <h4>Product Details</h4>
                            <p className="product-info">
                                52" blade span. 9-degree blade pitch. 153 x 12 mm DC motor size.
                                Maximum ceiling slope of 25-degrees with included canopy (Optional slope adapter not available).
                            </p>
                            <p className="product-info">
                                Integrated dimmable 18 watt CCT LED light module, comparable to a 150 watt incandescent bulb. 1,960 lumens.
                                Choice of color temperature, 2700K/3500K/5000K on hand-held remote control
                            </p>
                            <p className="product-info" >
                                Soft brass finish motor. Three solid wood dark walnut finish blades. Opal glass diffuser. Canopy is 6" wide x 3" high.
                            </p>
                            <p className="product-info">
                                Full-function 6-speed hand-held remote control included (Optional wall control not available). Casa Vieja brand ceiling fan.
                            </p>
                            <p className="product-info">
                                Fan height from ceiling to blades is 12" (with included 6" downrod). Ceiling to bottom of light is 15 1/2" (with included 6" downrod). UL listed for indoor use only
                            </p>
                        </div>
                        <div className="col-md-6 col-sm-6 col-xs-12">
                            <p className="product-info">
                                Smooth, handsome lines lend contemporary grace to this tasteful ceiling fan from Casa Vieja®. Three solid wood blades finished in dark walnut are paired with a soft brass finish motor, creating a cohesive look and feel.
                                This design includes a hand held remote control that controls both the fan and integrated CCT LED light.
                            </p>
                            <button className="btn btn-link" style={{ color: "#333" }}>
                                Replacement Parts & Accessories for Style #4376G
                            </button>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <h4>Product Documents</h4>
                            <button className="btn btn-link" style={{ color: "#333", marginBottom: "10px" }}>
                                Installlation Instructions for 52" Casa Delta DC Soft Brass CCT LED Ceiling Fan with Remote
                            </button>
                            <table class="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Features (Mouseover the underlined feature to review its benefits)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="table-bg">Speeds</td>
                                        <td>6 Speed</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">Fan Name</td>
                                        <td>52" Casa Delta DC Soft Brass LED DC Ceiling Fan</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">Blade Span</td>
                                        <td>52"</td>
                                    </tr>
                                    <tr>
                                        <td className="table-bg">Blade Type</td>
                                        <td>Not Reversible Blades</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">Reverse Air Flow</td>
                                        <td>Control Reverse</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">Mounting System</td>
                                        <td>Single</td>
                                    </tr>
                                    <tr>
                                        <td className="table-bg">Light Kit</td>
                                        <td>Included/Integrated</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">Manufacturer's Warrantye</td>
                                        <td>MFG. Limited Lifetime Motor Warranty + 1Yr Component Parts</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">Weight</td>
                                        <td>14</td>
                                    </tr>
                                    <tr>
                                        <td className="table-bg">Airflow</td>
                                        <td>4346 (Avg CFM) / 5748 (High CFM)</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">ElectricityUse</td>
                                        <td>22 (Avg Watt) / 35 (High Watt)</td>

                                    </tr>
                                    <tr>
                                        <td className="table-bg">AirflowEfficiency</td>
                                        <td>197 (Avg Efficiency) / 164 (High Efficiency)</td>
                                    </tr>
                                    <tr>
                                        <td className="table-bg">Other</td>
                                        <td>Indoor-Only Location</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <footer>
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <p className="title">Stay Connected Via Email</p>
                            <p className="caption">Get great offers and inspiration</p>
                            <span>
                                <input type="text" className="form-control" placeholder="Sign Up for Email Updates" />
                            </span>
                        </div>
                        <div className="col-md-6">
                            <p className="title">Get Lamp Plus Texts</p>
                            <p className="caption">Be the first to know about deals and more</p>
                            <span>
                                <input type="text" className="form-control" placeholder="Phone Number" />
                            </span>
                            <button className="btn btn-info" style={{ background: "#333", border: "1px solid #333", color: "#fff", marginTop: "15px" }}>
                                SIGN UP
                            </button>
                            <p className="caption-one">
                                *By signing up for texts, you agree to receive automated recurring marketing messages (including cart reminders) from Lamps Plus. You also accept the
                                <a href="https://www.lampsplus.com/help-and-policies/terms-of-use/">Terms</a> &amp;
                                <a href="https://www.lampsplus.com/help-and-policies/your-privacy-and-security/">Privacy</a>.
                                Consent is not a condition of purchase. Msg frequency varies. Msg &amp; data rates may apply. Text STOP to unsubscribe.
                            </p>
                        </div>
                    </div>

                    <hr />
                    <div className="row">
                        <div className="col-md-3">
                            <h4>About Us</h4>
                            <ul className="footer-links">
                                <li><a href="#">About Lamps Plus</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Charitable Partnerships</a></li>
                            </ul>
                        </div>
                        <div className="col-md-3">
                            <h4>Stores & Trade</h4>
                            <ul className="footer-links">
                                <li><a href="#">Store Locator</a></li>
                                <li><a href="#">Lighting Design Services</a></li>
                                <li><a href="#">Lamps Plus Pros</a></li>
                            </ul>
                        </div>
                        <div className="col-md-3">
                            <h4>Customer Service</h4>
                            <ul className="footer-links">
                                <li><a href="#">Help</a></li>
                                <li><a href="#">Contact Us</a></li>
                                <li><a href="#">Order Status</a></li>
                                <li><a href="#">Return Policy</a></li>
                                <li><a href="#">Rate Us</a></li>
                            </ul>
                        </div>
                        <div className="col-md-3">
                            <h4>Resources</h4>
                            <ul className="footer-links">
                                <li><a href="#">Ideas and Advice</a></li>
                                <li><a href="#">Catalogs</a></li>
                                <li><a href="#">Gift Cards</a></li>
                                <li><a href="#">Manage Accounts</a></li>
                                <li><a href="#">New Home Owner Coupon</a></li>
                            </ul>
                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <div className="text-center" style={{ color: "#333", fontSize: "13px" }}>
                            The Nation’s Largest Lighting Retailer &nbsp; | <span>© 2026 Lamps Plus, Inc. All rights reserved.</span>
                        </div>
                    </div>
                    <div className="row" style={{ marginTop: "15px", whiteSpace: "nowrap" }}>
                        <div className="col-md-2 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>Terms of Use</a>
                        </div>
                        <div className="col-md-1 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>Accessibility</a>
                        </div>
                        <div className="col-md-1 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>Privacy Policy</a>
                        </div>
                        <div className="col-md-2 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>Site Map</a>
                        </div>
                        <div className="col-md-2 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>Manage Cookies</a>
                        </div>
                        <div className="col-md-2 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>CCPA Policy</a>
                        </div>
                        <div className="col-md-2 text-center">
                            <a href="#" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>Shipping Policy</a>
                        </div>
                    </div>
                    <p style={{ marginTop: "15px", fontSize: "13px" }}>
                        *Free Shipping requires a minimum purchase of $49.
                        These shipping terms are only valid for items using standard shipping to the 48 US contiguous states - Alaska and Hawaii excluded.
                        <span className="btn btn-link" style={{ color: "#333", textDecoration: "none", fontSize: "13px" }}>View full policy</span>
                    </p>
                </div>
            </footer>
        </div>

    );
};

export default ProductDetailPage;
