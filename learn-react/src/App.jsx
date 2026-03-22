import React from 'react'
import Card from './components/card';



const App = () => {

  const users = [
    { id: 1, user: "Ram", age: 19 },
    { id: 2, user: "Rohan", age: 193 },
    { id: 3, user: "Raman", age: 119 }
  ];

  return (
    <>
      {users.map((user) => (
        <Card
          key={user.id}
          user={user.user}
          age={user.age}
        />
      ))}
    </>
  );
};


export default App;
