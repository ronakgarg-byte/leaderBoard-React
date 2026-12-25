// import Home from "./pages/Home";
// import About from "./pages/About";
// import Product from "./pages/Product";
// import TodoList from "./pages/TodoList.jsx";
// import First from "./components/First";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <First />,
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "/about",
//         element: <About />,
//       },
//       {
//         path: "/todo-list",
//         element: <TodoList />,
//       },
//       {
//         path: "/product",
//         element: <Product />,
//       },
//     ],
//   },
// ]);

// function App() {
//   return <RouterProvider router={router} />;
// }
// export default App;
// import CricketLeaderboard from "./pages/CricketLeaderboard";
import CricketLeaderboard from "./CricketLeaderboard";
function App() {
    return (
        <div>
            <CricketLeaderboard />
        </div>
    );
}

export default App;