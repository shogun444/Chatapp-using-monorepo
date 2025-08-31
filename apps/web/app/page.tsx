"use client"

import TextInput from "@repo/ui/textInput"
import {Button} from "@repo/ui/button"
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()

  return (
  <>
  <div 
  style={{
   
    width : "100%",
    display : "flex",
    flexDirection : "row",
    justifyContent : "center"
  }}
  >
  <h1>Chat App</h1>
</div>
  <div style={{
    display : "flex",
    justifyContent : "center",
    paddingTop : 20
  }}>
  <TextInput varient="default" type="text" name="Enter Room Id "  />
  <Button onClick={() => router.push('/23')}>
    Join Room
    </Button>
</div>
  
</>  
);
}
