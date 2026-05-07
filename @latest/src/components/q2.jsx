// context api implementation

import React, { createContext, useContext } from "react";

const MyContext = createContext();

function Child() {
  const data = useContext(MyContext);

  return (
    <div>
      <h2>Child Component</h2>
      <p>Name: {data.name}</p>
      <p>Age: {data.age}</p>
    </div>
  );
}

function App() {
  const user = {
    name: "jatin",
    age: 19
  };

  return (
    <MyContext.Provider value={user}>
      <h1>Parent Component</h1>
      <Child />
    </MyContext.Provider>
  );
}

export default App;