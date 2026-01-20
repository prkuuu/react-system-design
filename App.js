const parent = React.createElement("div", { id: "parent" }, [
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", { id: "heading" }, "Namaste React")
  ),
  React.createElement("div", { id: "child2" }, "Hello World"),
]);

const heading = React.createElement("h1", { id: "heading" }, "Namaste React");

console.log(parent); // React.createElement return an object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
