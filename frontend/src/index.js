import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Login from './Components/Login';
import Main from './Components/Main';
// import Counter from './Components/Counter';
// import Register from './Components/Register';
// import JavaScript from './Components/JavaScript';
// import Fir from './Components/First';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/*<App /> */}
    {/* <First/> */}
    {/* <Fir/> */}
    {/* <JavaScript/> */}
    {/* <Counter/> */}
    {/* <Register/> */}
    {/* <Login/>  */}
    <Main/>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();