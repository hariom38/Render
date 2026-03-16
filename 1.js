const element1=React.createElement('h1',{},"hello meet")
const element2=React.createElement('p',{},"kaise ho ")

const root=ReactDOM.createRoot(document.getElementById('root'))
// root.render(element1)
// root.render(element2)

const div1=React.createElement('div',{},[element1,element2])
root.render(div1)