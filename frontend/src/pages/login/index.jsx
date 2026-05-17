import UserLayout from "@/layout/UserLayout";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import styles from "./style.module.css";
import { loginUser, registerUser } from "@/config/redux/action/authAction";
import { emptyMessage } from "@/config/redux/reducer/authReducer";

function LoginComponent() {
  const authState = useSelector((state) => state.auth);
  const router = useRouter();
  const dispatch = useDispatch();

  const [userLoginMethod, setUserLoginMethod] = useState(false); // false = Sign Up, true = Sign In
  const [email, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");

 useEffect(() => {
    if (authState.loggedIn) {
      // If your Redux state stores the token, grab it from there
      if (authState.token) {
        localStorage.setItem("token", authState.token);
      }
      router.push("/dashboard");
    }
  }, [authState.loggedIn, authState.token]);

useEffect(() => {
    if (localStorage.getItem("token")) {
      router.push("/dashboard");
    }
  }, []); // Added empty array here

  useEffect(() => {
    dispatch(emptyMessage())
  }, [userLoginMethod]);

  const handleRegister = () => {
    console.log("registering...");
    dispatch(registerUser({ username, password, email, name }));
  };


const handleLogin = async () => {
    try {
        console.log("Attempting login...");
        // .unwrap() allows you to work with the returned data directly 
        // or jumps straight to the catch block if the API returns an error.
        const result = await dispatch(loginUser({ email, password })).unwrap();

        console.log("Full Result:", result); // Debug: See exactly what the API sent

        if (result && result.token) {
            localStorage.setItem("token", result.token);
            console.log("Token saved to localStorage!");
        } else {
            console.error("Token missing in response payload");
        }
    } catch (err) {
        console.error("Login failed:", err);
    }
};

  return (
    <UserLayout>
      <div className={styles.container}>
        <div className={styles.cardContainer}>
          {/* Left Side */}
          <div className={styles.cardContainer__left}>
            <p className={styles.cardleft__heading}>
              {userLoginMethod ? "Sign In" : "Sign Up"}
            </p>

            <p
              style={{
                color: authState.isError ? "red" : "green",
              }}
            >
              {authState.message.message}
            </p>

            <div className={styles.inputContainers}>
              {!userLoginMethod && (
                <div className={styles.inputRow}>
                  <input
                    onChange={(e) => setUsername(e.target.value)}
                    className={styles.inputField}
                    type="text"
                    placeholder="Username"
                  />
                  <input
                    onChange={(e) => setName(e.target.value)}
                    className={styles.inputField}
                    type="text"
                    placeholder="Name"
                  />
                </div>
              )}

              <input
                onChange={(e) => setEmailAddress(e.target.value)}
                className={styles.inputField}
                type="email"
                placeholder="Email"
              />
              <input
                onChange={(e) => setPassword(e.target.value)}
                className={styles.inputField}
                type="password"
                placeholder="Password"
              />
            </div>

            <div
              onClick={() => {
                if (userLoginMethod) {
                  handleLogin();
                } else {
                  handleRegister();
                }
              }}
              className={styles.buttonWithOutline}
            >
              <p>{userLoginMethod ? "Sign In" : "Sign Up"}</p>
            </div>
          </div>

          {/* Right Side */}
          <div className={styles.cardContainer__right}>
            <div>
              {userLoginMethod ? <p>Don't have an Account?</p>  :   <p>Already Have an Account?</p>}
               
                <div onClick={()=>{
                    setUserLoginMethod(!userLoginMethod)
                }}  style={{ color: "black", textAlign: "center", cursor: "pointer" }}
              className={styles.buttonWithOutline}>
                  <p>{userLoginMethod ? "Sign Up" : "Sign In"}</p>

                </div>
            </div>
        
          </div>
        </div>
      </div>
    </UserLayout>
  );
}

export default LoginComponent;
