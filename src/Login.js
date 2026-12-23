
import React from 'react';
import './Login.css';

function Login() {
    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Login / Signup</h1>
                    <>
                        <label>Mobile Number</label>
                        <div className="mobile-input">
                            <span>+91</span>
                            <input
                                type="tel"
                                placeholder="Enter mobile number"
                                maxLength="10"
                            />
                        </div>
                        <button>
                            Send OTP
                        </button>
                    </>
                <p className="login-terms">
                    By continuing you agree to terms & conditions
                </p>
            </div>
        </div>
    );
}
export default Login;
