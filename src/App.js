import React, { Component } from 'react'
import FuncCounter from './components/FuncCounter'
import ClassCounter from './components/ClassCounter'

// import KoreaImg from './assets/images/Korea_photo.jpg'


 export default class App extends Component {
  state={
    count:110
  }
  render(){
  return (
    <div>
      <FuncCounter num={this.state.count}/>
      <hr />
      <ClassCounter num={this.state.count}/>
        {/* /* <img src= {KoreaImg} /> */ }

    </div>
   )
  }
 }


// export default App