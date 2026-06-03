1.First class

```jsx
const App = ()=>{
  let userName= "John"
  let email = "j@jmail.com"
  let phone = "012345678"
  let users=["Gopika","Archana","Zareel miss"]
  let userInfo = [
    {name:"Archana",role:"admin",age:19},
    {name:"Gopika",role:"Moderator",age:19},
    {name:"Shon",role:"user",age:20},
  ];
  return(
    <div>
      <h1 className="text-5xl text-red-500 font-ole">Hello World {userName}</h1>
      <h1 className="text-5xl text-red-500 font-ole"> {email}</h1>
      <h1 className="text-5xl text-red-500 font-ole"> {phone}</h1>
      {
        users.map((item) => {
          return(
            <div>
              <p className="font-ole text-3xl text-blue-600">{item}</p>
            </div>
          )
        })
      }
    </div>
  )
}

export default App

const App = ()=>{
  let userInfo = [
    {name:"Archana",role:"admin",age:19},
    {name:"Gopika",role:"Moderator",age:19},
    {name:"Shon",role:"user",age:20},
  ];
  return(
    <div>
      userInfo.map((item) => {
        return(
          <div>
            <h1>{item.name}</h1>
          </div>
        )
      }))
      
    </div>
)};

export default App

ternary op 
import React from "react";

function App() {
  let score=5
  let isDanger=false
  return(
    <div>
      {score >= 5? "Welldone":"Try again"}
      <div>
        <h1 className={`{isDanger ? "text-red-500": "text-green-700"}`}>
        current zone
        </h1>
      </div>
    </div>
  );
}

export default App;

```
