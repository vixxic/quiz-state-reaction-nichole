import { useState } from "react";
import "./TodoApp.css";
import { FaPlus } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";

function TodoApp() {
  const [inputList, setInputList] = useState("");
  const [lists, setLists] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputList === "") return;

    setLists([...lists, inputList]);
    setInputList("");
  };

  const handleDelete = (index) => {
    const newLists = lists.filter((item, i) => i !== index);
    setLists(newLists);
  };

  return (
    <>
      <div className="todoApp-con">
        <form onSubmit={handleAdd} className="todo-form">
          <input
            className="list-input"
            value={inputList}
            placeholder="Add Item"
            onChange={(e) => setInputList(e.target.value)}
          />
          <button
            type="submit"
            className="input-btn"
            disabled={inputList === ""}
          >
            <FaPlus />
          </button>
        </form>
        <hr
          style={{
            width: "100%",
            borderColor: "rgb(41, 36, 75)",
            height: "0",
          }}
        />

        {lists.length === 0 ? <p className="todotext">No tasks yet...</p> : ""}
        {lists.length !== 0 ? <p className="todotext">To Do</p> : ""}

        <div className="todo-list">
          <ul>
            {lists.map((list, index) => (
              <li key={index}>
                {list}
                <button
                  onClick={() => handleDelete(index)}
                  className="delete-btn"
                >
                  <FaTrashAlt />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default TodoApp;
