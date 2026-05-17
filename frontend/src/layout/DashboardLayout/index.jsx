import React, { useEffect, useState } from "react"; // Added useState here
import { useRouter } from "next/router";
import styles from "./index.module.css";
import { setTokenIsThere } from "@/config/redux/reducer/authReducer";
import { useDispatch, useSelector } from "react-redux";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);

  // Initialize as true to prevent the blink during the first render
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    
    if (token === null) {
      router.push("/login");
    } else {
      dispatch(setTokenIsThere());
      setLoading(false); // Stop loading only if token exists
    }
  }, [dispatch, router]);

  // CRITICAL: If still loading, return null (or a spinner)
  if (loading) {
    return null; 
  }

  return (
    <div>
      <div className="container">
        <div className={styles.homeContainer}>
          <div className={styles.homeContainer__leftBar}>
            <div onClick={() => router.push("/dashboard")} className={styles.sideBarOption}>
              {/* SVG icon */}
              <p>Scroll</p>
            </div>
            {/* ... other sidebar items ... */}
          </div>

          <div className="homeContainer__feedContainer">{children}</div>

          <div className="homeContainer__extraContainer">
            <h3>Top Profiles</h3>
            {authState.all_profile_fetched &&
              authState.all_users.map((profile) => (
                <div key={profile._id} className={styles.extraContainer__profile}>
                  <p>{profile.userId.name}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}