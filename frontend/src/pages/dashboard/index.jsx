import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";

import {
  getAllPosts,
  createPost,
} from "@/config/redux/action/postAction";

import {
  getAboutUser,
  getAllUsers,
} from "@/config/redux/action/authAction";

import UserLayout from "@/layout/UserLayout";
import DashboardLayout from "@/layout/DashboardLayout";

import styles from "./index.module.css";
import { BASE_URL } from "@/config";

export default function Dashboard() {
  const router = useRouter();
  const dispatch = useDispatch();

  const authState = useSelector((state) => state.auth);
  const postState = useSelector((state) => state.postReducer);

  const [postContent, setPostContent] = useState("");
  const [fileContent, setFileContent] = useState(null);

  // ===============================
  // FETCH DATA AFTER AUTH CHECK
  // ===============================
  useEffect(() => {
    if (authState.isTokenThere) {
      dispatch(getAllPosts());
      dispatch(
        getAboutUser({
          token: localStorage.getItem("token"),
        })
      );
    }

    if (!authState.all_profiles_fetched) {
      dispatch(getAllUsers());
    }
  }, [authState.isTokenThere, dispatch]);

  // ===============================
  // HANDLE POST UPLOAD
  // ===============================
  const handleUpload = async () => {
    await dispatch(
      createPost({
        file: fileContent,
        body: postContent,
      })
    );

    setPostContent("");
    setFileContent(null);
  };

  // ===============================
  // AUTH LOADING STATES (IMPORTANT)
  // ===============================
  if (!authState.isTokenThere) {
    return (
      <UserLayout>
        <DashboardLayout>
          <h2>Checking authentication...</h2>
        </DashboardLayout>
      </UserLayout>
    );
  }

  if (!authState.user) {
    return (
      <UserLayout>
        <DashboardLayout>
          <h2>Loading user...</h2>
        </DashboardLayout>
      </UserLayout>
    );
  }

  // ===============================
  // MAIN DASHBOARD UI
  // ===============================
  return (
    <UserLayout>
      <DashboardLayout>
        <div className={styles.scrollComponent}>
          <div className={styles.wrapper}>
            
            {/* CREATE POST */}
            <div className={styles.createPostContainer}>
              <img
                className={styles.userProfile}
                width={200}
                src={`${BASE_URL}/${authState.user.userId?.profilePicture}`}
                alt=""
              />

              <textarea
                onChange={(e) => setPostContent(e.target.value)}
                value={postContent}
                placeholder={"What's in your mind?"}
                className={styles.textAreaOfContent}
              ></textarea>

              <label htmlFor="fileUpload">
                <div className={styles.Fab}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </div>
              </label>

              <input
                onChange={(e) => setFileContent(e.target.files[0])}
                type="file"
                hidden
                id="fileUpload"
              />

              {postContent.length > 0 && (
                <div
                  onClick={handleUpload}
                  className={styles.uploadButton}
                >
                  Post
                </div>
              )}
            </div>

            {/* POSTS LIST */}
            <div className={styles.postsContainer}>
              {postState.posts?.map((post) => (
                <div key={post._id} className={styles.singleCard}>
                  <div className={styles.singleCard__profileContainer}>
                    <img
                      className={styles.userProfile}
                      src={`${BASE_URL}`}
                      alt=""
                    />
                    <p>{post.userId?.name}</p>
                    <p>@{post.userId?.username}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </DashboardLayout>
    </UserLayout>
  );
}