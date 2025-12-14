
import React from 'react'
export default function Services(){
const list = ['OPD Consultations','Emergency Care','Diagnostics','Minor Procedures','Health Checkups']
return (
<section className="container section">
<h3>Services</h3>
<ul>
{list.map((s,i)=>(<li key={i}>{s}</li>))}
</ul>
</section>
)
}