import "./App.css";
import UserCard from "./UserCard";

function App() {
  return (
    <>
      <UserCard name="sanket" role="admin" verified={true} />
    </>
  );
}

export default App;
