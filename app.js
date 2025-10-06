let parent=React.createElement("div",{id:"parent"},
    React.createElement("div",{id:"child"},
        [React.createElement("h1",{id:"subchild"},"I'm a h1 Tag"),React.createElement("h2",{},"I'm a h2 Tag")]
    )
 );





// const heading=React.createElement("h1",{
//     id:"heading",
//     style:{color:"red"}
// },
// "Hello World from React!")
    
    const root=ReactDOM.createRoot(document.getElementById("root"))
    root.render(parent)

