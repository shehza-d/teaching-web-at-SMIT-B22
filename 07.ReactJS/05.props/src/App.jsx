function MyButton(Props) {
  console.log("🚀 Props >> ", Props.saylani);

  return <button>I'm a button {Props.saylani}</button>;
}

function App() {
  const handleMyClick = (event) => {
    console.log("Hello from Function", event);
  };

  return (
    <div>
      hello world
      <MyButton saylani="Ahmed" />
      <MyButton saylani="Shehzad" />
      <br />
      <button onClick={handleMyClick}>Testing new button</button>
    </div>
  );
}

export default App;
