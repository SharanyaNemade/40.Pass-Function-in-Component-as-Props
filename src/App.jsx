import "./App.css";
import FuncAsProp from "./FuncAsProp";

function App() {
  const displayName = (name) => {
    alert(name);
  }

  const getUser = () => {
    alert("Get user function called")
  }

  return (
    <div>
      <h1>Passing Function as Props</h1>
      <FuncAsProp displayName={displayName} name="Anil" getUser={getUser}/>
      <FuncAsProp displayName={displayName} name="Sam" getUser={getUser}/>
      <FuncAsProp displayName={displayName} name="Krip" getUser={getUser}/>
      <FuncAsProp displayName={displayName} name="Dron" getUser={getUser}/>
      <FuncAsProp displayName={displayName} name="Kutuhal" getUser={getUser}/>
    </div>
  );
}

export default App;
