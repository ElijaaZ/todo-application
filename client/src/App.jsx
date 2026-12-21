import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Todos from "./components/todos/Todos";
import Notes from "./components/Notes/Notes";
import { ModalProvider } from "./components/context/ModalContext";
import ModalManager from "./components/layout/ModalManager";

function App() {
  return (
    <ModalProvider>
      <div className="app_wrapper">
        <BrowserRouter>
          <ModalManager />

          <Routes>
            <Route path="/" element={<Todos />} />

            <Route
              path="/notes"
              element={
                <div style={{ overflow: "auto", height: "100%" }}>
                  <Notes />
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </div>
    </ModalProvider>
  );
}

export default App;
