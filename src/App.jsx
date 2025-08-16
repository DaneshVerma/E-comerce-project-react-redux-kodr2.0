import React, { useEffect } from "react";
import AppRouter from "./router/AppRouter";
import { useDispatch } from "react-redux";
import { addUser } from "./features/AuthReducer";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    let authenticatedUser = JSON.parse(localStorage.getItem("auth")) || null;
    if (authenticatedUser) {
      dispatch(addUser(authenticatedUser));
    }
  });
  return (
    <div>
      <AppRouter />
    </div>
  );
};

export default App;
