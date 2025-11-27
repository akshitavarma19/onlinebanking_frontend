import React, { Component } from 'react';
import './App.css';
import { callapi } from './api';

class App extends Component {
    constructor() {
        super();
        this.signin = this.signin.bind(this);
    }

    showsignin() {
        let popup = document.getElementById("popup");
        popup.style.display = "flex";
        document.getElementById("popupheader").innerHTML = "Login";

        document.getElementById("signin").style.display = "block";
        document.getElementById("signup").style.display = "none";

        username.value = "";
        password.value = "";
    }

    showSignup() {
        let popup = document.getElementById("popup");
        popup.style.display = "flex";
        document.getElementById("popupheader").innerHTML = "Create New Account";

        document.getElementById("signin").style.display = "none";
        document.getElementById("signup").style.display = "block";

        fullname.value = "";
        email.value = "";
        dateofbirth.value = "";
        signuppassword.value = "";
        confirmPassword.value = "";
    }

    closeSignIn = (e) => {
        if (e.target.id === "popup") {
            document.getElementById("popup").style.display = "none";
        }
    }

    signin() {
        username.style.border = "";
        password.style.border = "";

        if (username.value === "") {
            username.style.border = "2px solid red";
            username.focus();
            return;
        }

        if (password.value === "") {
            password.style.border = "2px solid red";
            password.focus();
            return;
        }

        let data = JSON.stringify({
            email: username.value,
            password: password.value
        });

        callapi("POST", "http://localhost:2006/banking/signup", data, this.signinResponse);
    }

    signinResponse = () => {
        window.location.replace("/dashboard");
    }

    render() {
        return (
            <div id="container">
                {/* POPUP */}
                <div id="popup" onClick={this.closeSignIn}>
                    <div id="popupwindow">
                        <div id="popupheader"></div>

                        {/* LOGIN SECTION */}
                        <div id="signin">
                            <label>Username</label>
                            <input type="text" id="username" />

                            <label>Password</label>
                            <input type="password" id="password" />

                            <div className="forgetPassword">Forgot Password?</div>

                            <button className="actionBtn" onClick={this.signin}>LOGIN</button>

                            <p className="switchText">
                                Don't have an account?
                                <span onClick={this.showSignup}> Signup</span>
                            </p>
                        </div>

                        {/* SIGNUP SECTION */}
                        <div id="signup">
                            <label>Fullname</label>
                            <input type="text" id="fullname" />

                            <label>Email</label>
                            <input type="text" id="email" />

                            <label>Date of Birth</label>
                            <input type="date" id="dateofbirth" />

                            <label>Gender</label>
                            <select id="gender">
                                <option value=""></option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="none">None</option>
                            </select>

                            <label>Password</label>
                            <input type="password" id="signuppassword" />

                            <label>Confirm Password</label>
                            <input type="password" id="confirmPassword" />

                            <button className="actionBtn">REGISTER</button>

                            <p className="switchText">
                                Already have an account?
                                <span onClick={this.showsignin}> Signin</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* HEADER */}
                <div id="header">
                    <h1>Online Banking System</h1>
                </div>

                {/* MAIN */}
                <div id="main">
                    <div className="welcomeBox">
                        <h2>Welcome to Online Banking System</h2>

                        <button className="mainBtn" onClick={this.showsignin}>Signin</button>
                        <button className="mainBtn" onClick={this.showSignup}>Signup</button>
                        <button className="mainBtn">About</button>
                    </div>
                </div>

                {/* FOOTER */}
                <div id="footer">
                    © 2024 | All Rights Reserved
                </div>
            </div>
        );
    }
}

export default App;
