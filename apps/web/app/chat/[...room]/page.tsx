"use client"
import { Button } from "@repo/ui/button"
import TextInput from "@repo/ui/textInput"

export default function Chat(){
  return(<div style={{
    height : '100vh',
    width : '100vw',

  }}>
  <div style={{
    width : '100vw',
    fontSize : 40,
    textAlign : "center"
  }}>
    This is the chatRoom
  </div>


<div style={{
  height :  '50vh',
  width : '80vw'
}}></div>

<div style={{
  display : "flex",
  justifyContent : "center"
}}>
  <TextInput varient="large"
  name="Enter your message " type="text"/>
  <Button onClick={()=>{

  }}>
    Send
  </Button>
  </div>
  </div>)
}