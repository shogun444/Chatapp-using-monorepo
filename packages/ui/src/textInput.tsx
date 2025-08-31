

interface Props{
name : string,
type : 'text' | 'number',
varient : 'default' | 'large'
}

export default function TextInput({name,type,varient} : Props){
  return(<div>
    
    <input 
    style={{
      padding :10,
      borderRadius : 5,
      marginRight :7,
      paddingLeft : varient === 'default'? 0 : 100,
      paddingRight   : varient === 'default'? 0 : 100
    }}
    type={type} placeholder={name} />
  </div>)
}