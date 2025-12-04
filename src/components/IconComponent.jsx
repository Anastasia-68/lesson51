import React from 'react'
import { FaReact } from 'react-icons/fa'


export default function IconComponent(){
return (
<div style={{display:'flex',alignItems:'center',gap:12}}>
<div style={{width:56,height:56,display:'grid',placeItems:'center',background:'#eef2ff',borderRadius:12}}>
<FaReact size={28} />
</div>
</div>
)
}