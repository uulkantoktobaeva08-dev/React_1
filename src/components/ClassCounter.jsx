import React, { Component } from 'react'

export default class ClassCounter extends Component {
  state= {
    count:6
  }
  plus=()=>{
    this.setState({count:this.state.count+1})
  }
  minus=()=>{
    this.setState({count:this.state.count-1})
  }
  resert=()=>{
    this.setState({count:0})
  }
  render() {
    return (
      <div>
        <h1>Class Component Counter</h1>
        <h3>{this.props.num}</h3>
        <button onClick={this.plus}>+</button>
        <button onClick={this.resert}>resert</button>
        <button onClick={this.minus}>-</button>
      </div>
    )
  }
}
