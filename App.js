//creating nested element

// <div id="parent">
//    <div id ="child">
//        <h1>Im a H1 tag</h1>
//        <h2>Im a H1 tag</h2>
//    </div>
//    <div id ="child2">
//        <h1>Im a H1 tag</h1>
//        <h2>Im a H1 tag</h2>
//    </div>
// </div>



const parent =React.createElement(
    "div",
    {id:"parent"},
    [
        React.createElement(
        "div",
        {id:"child"},
        [React.createElement(
            "h1",
            {},
            "Im a H1 tag"
        ),React.createElement(
            "h2",
            {},
            "Im a h2 tag")
        ]
    ),React.createElement(
        "div",
        {id:"child2"},
        [React.createElement(
            "h1",
            {},
            "Im a H1 tag"
        ),React.createElement(
            "h2",
            {},
            "Im a h2 tag")
        ]
    )
    ]
)
console.log(parent)
const root = ReactDOM.createRoot(document.getElementById("root")); //accessing element to render the heading
root.render(parent)


//heading is an object

// const heading = React.createElement(
//     "h1",
//     {id:"heading"},
//     "Hello world from react"
// ); //creating element in React


// root.render(heading); //rendering heading inside div 