import React from 'react';//Component is a reusable piece of UI,ex- button
import ReactDOM from 'react-dom/client';
import { Parent } from './Parent';
// //first component in react
// function FirstComponet()//component- one component that retruns one element
// {
//   return <h1>hi from first component</h1>//element
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <FirstComponet/>
 
// );/

//one component that returns mutiple element
// for displaying multiple element, we can use either<div> tag or react fragment<></>

// 

// Crateing parent component with child components

// function Counter()
// {
//   return <h1>counter:0</h1>
// }

// function Button()
// {
//   return <button>+1</button>
// }

// function Parent()
// {
//   return(
//     <><Counter/>
//      <Button/>
// </>
//   )
// }
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <Parent/>
// );

const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <Parent/>
  )