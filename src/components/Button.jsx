import React from 'react'
import { FaCheck } from 'react-icons/fa'


export default function Button({children, onClick}){
return (
<button onClick={onClick} style={{
display:'inline-flex',alignItems:'center',gap:8,padding:'8px 14px',borderRadius:8,border:'none',cursor:'pointer',background:'#4f46e5',color:'#fff',fontWeight:600
}}>
<FaCheck />
{children}
</button>
)
}