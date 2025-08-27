import React from "react";
import ReactDOM from "react-dom/client";

import App from "./Redux-thunk/App";
import { store } from "./Redux-thunk/app/store";
import { Provider } from "react-redux";
import { fetchusers } from "./Redux-thunk/features/users/UserSlice";
import { fetchposts } from "./Redux-thunk/features/posts/PostSlice";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
store.dispatch(fetchusers());
store.dispatch(fetchposts());

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/*" element={<App />} />
        </Routes>
      </Router>
    </Provider>
  </React.StrictMode>
);
