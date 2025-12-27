import "./App.css";
import { useState, useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import classes from "./style.module.css";
import TodoItem from "./components/todo-item";
import { Button } from "@mui/material";

function App() {
  const [loading, setLoading] = useState(false);
  const [todoList, setTodoList] = useState([]);
  const [singleTodoDetails, setSingleTodoDetails] = useState(null);
  const [isDialogOpen, setIsDailogOpen] = useState(false);

  const getDetailsOfCurrentTodo = async (todoId) => {
    try {
      const res = await fetch(`https://dummyjson.com/todos/${todoId}`);
      const jsonRes = await res.json();
      if (jsonRes) {
        setSingleTodoDetails(jsonRes);
        setIsDailogOpen(!isDialogOpen);
      }
    } catch (err) {
      console.error(err);
    }
  };
  const getTodoData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/todos");
      const jsonRes = await res.json();
      if (jsonRes?.todos && jsonRes?.todos?.length > 0) {
        setTodoList(jsonRes.todos);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    getTodoData();
  }, []);

  return (
    <div className={classes.mainWrapper}>
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <h1 className={classes.headerTitle}>
            Simple Todo app using Material UI
          </h1>
          <div className={classes.todoListWrapper}>
            {todoList && todoList?.length > 0
              ? todoList.map((item) => (
                  <TodoItem
                    todo={item}
                    getDetailsOfCurrentTodo={getDetailsOfCurrentTodo}
                  />
                ))
              : null}
          </div>
        </>
      )}
      {isDialogOpen && singleTodoDetails && (
        <div className={classes.todoDialog}>
          <p>{singleTodoDetails?.todo}</p>
          <Button
            sx={{
              backgroundColor: "#000",
              color: "#fff",
              opacity: "0.75",
              "&:hover": {
                backgroundColor: "#000",
                color: "#fff",
                opacity: "1",
              },
            }}
            onClick={() => setIsDailogOpen(false)}
          >
            Close
          </Button>
        </div>
      )}
    </div>
  );
}

export default App;
