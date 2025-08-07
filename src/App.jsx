import "./App.css";
import Header from "./components/Header.jsx";
import Entry from "./components/Entry.jsx";
import data from "./data.js";

export default function App() {
  const travelData = data.map((entry) => (
    <Entry key={entry.id} entry={entry} />
  ));

  return (
    <>
      <Header />
      {travelData}
    </>
  );
}
