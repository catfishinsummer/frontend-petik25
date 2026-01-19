import React from 'react'
import { Component } from "react";
export default class Lifecycle extends Component {
  constructor(props) {
    super(props);
    console.log("1. Constructor: ");
    this.state = {
        count: 0,
    } 
  }

  componentDidMount() {
    console.log("componentDidMount: Komponen sudah dirender ke DOM");
    
    // Perubahan pada DOM: Mengubah teks button, warna teks dan background
    // button setelah komponen dimount
    document.getElementById("btn").textContent = "klik untuk tambah";
    document.getElementById("btn").style.backgroundColor = "#3674B5";
    document.getElementById("btn").style.color = "#fff";

    this.interval = setInterval(() => {
        console.log("Count sekarang", this.setState.count);
    }, 1000);
  }

  componentDidUpdate(prefProps, prevState) {
    console.log("3. componentDidUpdate: Komponen diperbarui",
        prevState.count,
        "->",
        this.setState.count
    );
  }

  componentWillUnmount() {
    console.log("4. componentWillUnmount: Komponen akan dihapus");
    
  }

  increment = () => {
    this.setState({count: this.state.count + 1});
  }
    render(){
        console.log("render: Komponen sedang dirender");
        
      return (
      <div>
        <h2>React Lifecycle</h2>
        <p>Count: {this.state.count}</p>
        <button id="btn" onClick={this.increment}>Tambah</button>
      </div>
    )
}
}



