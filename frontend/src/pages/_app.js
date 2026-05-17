import { store } from "@/config/redux/store";
import "@/styles/globals.css";
import { Component } from "react";
import { Provider } from "react-redux";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Provider store={store}>
        <Component {...pageProps} />;
      </Provider>
    </>
  );
}

// //ye hai darawana chiz aur issi ko eliminate karne ke liye hum provider use karte hai
// <AuthContext>
//   <PostContextAPI>
//     <AdminContextAPI>
//       <LearningContextAPI>
//         <App>
//           <Component {...pageProps}/>
//         </App>
//       </LearningContextAPI>
//     </AdminContextAPI>
//   </PostContextAPI>
// </AuthContext>;
