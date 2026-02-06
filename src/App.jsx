import { useState } from "react";
import "./App.css"


const Todo = () => {

  const [inputData, setInputData] = useState("");
  const [allData, setAllData] = useState([]);
  const [inputEdit, setInputEdit] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all"); 

  const onSum = () => {

     

    setAllData([
        ...allData ,  
       {text:inputData , isCom:false}  
    ]);
    setInputData("");
  };


  const onSubmit = () => {
    setAllData(allData.map(item =>
      item.id === editIndex ? { ...item, text: inputEdit } : item
    ));
    setEditIndex(null);
    setInputEdit("");
  };

    const onHandledit = (id) => {
    const ed = allData.find(item => item.id === id);
    setInputEdit(ed.text);
    setEditIndex(id);
  };


  const onCompleted = (id) => {
    setAllData(allData.map(item =>
      item.id === id ? { ...item, isCom: !item.isCom } : item
    ));
  };

  const Dlt = (id) => {
    setAllData(allData.filter(item => item.id !== id));
  };

  const filteredData =
    filter === "completed"
      ? allData.filter(item => item.isCom)
      : filter === "pending"
      ? allData.filter(item => !item.isCom)
      : allData;

  return (

   <div>
      <div>
        <input
          type="text"
          placeholder="Add todo list..."
          value={inputData}
          onChange={e => setInputData(e.target.value)}
        />
        <button onClick={onSum}>Add</button>
      </div>

      {editIndex !== null && (
        <div>
          <input
            type="text"
            value={inputEdit}
            onChange={e => setInputEdit(e.target.value)}
          />
          <button onClick={onSubmit}>Update</button>
        </div>
      )} 

      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div> 

      <div>
        {filteredData.map(value => (
          <div key={value.id}>
            {value.isCom ? <del>{value.text}</del> : <p>{value.text}</p>}

                <button onClick={() => onHandledit(value.id)}>edit</button>
                <button onClick={() => onCompleted(value.id)}>completed</button>
                <button onClick={() => Dlt(value.id)}>delete</button>

          </div>
        ))}
      </div> 
    </div>
  );
};

export default Todo;
