import { useState } from "react"
import { motion } from "framer-motion"
import { FaReact, FaNodeJs, FaVuejs, FaLaravel } from "react-icons/fa"
import { SiMysql, SiRedis } from "react-icons/si"

const projects = [
{
title: "School Revenue Platform",

summary:
"Revenue and payment platform used by hundreds of schools.",

metrics: [
"700+ Schools",
"Payment Systems",
"High Transaction Volume"
],

details:
"Designed backend services for payment workflows including gateway integrations, POS devices and webhook confirmations.",

tech: [
{icon:<FaLaravel/>},
{icon:<FaNodeJs/>},
{icon:<FaReact/>},
{icon:<FaVuejs/>},
{icon:<SiMysql/>},
{icon:<SiRedis/>}
]
},

{
title: "Hospital Management System",

summary:
"Healthcare operations platform managing billing and patient workflows.",

metrics:[
"Hospital Operations",
"Real-time Updates",
"Multi Department System"
],

details:
"Developed REST APIs and implemented WebSockets for real-time hospital operations including billing and pharmacy modules.",

tech:[
{icon:<FaLaravel/>},
{icon:<FaVuejs/>},
{icon:<SiMysql/>}
]
}

]

const Projects = () => {

const [active,setActive] = useState<number | null>(null)

return (

<section id="projects" className="py-32 max-w-6xl mx-auto px-6">

<h2 className="text-3xl font-bold text-center mb-16">
Projects
</h2>

<div className="grid md:grid-cols-2 gap-10">

{projects.map((p,index)=>{

const isActive = active === index

return(

<motion.div
key={index}
whileHover={{scale:1.02}}
onClick={()=>setActive(isActive ? null : index)}

className="
cursor-pointer
p-8
rounded-xl
bg-white/5
border border-white/10
backdrop-blur-xl
hover:border-purple-500
transition
"
>

<h3 className="text-xl font-semibold mb-3">
{p.title}
</h3>

<p className="text-gray-400 mb-4">
{p.summary}
</p>

<div className="flex gap-2 flex-wrap mb-4">

{p.metrics.map(m=>(
<span
key={m}
className="text-xs px-2 py-1 border border-purple-500/40 rounded"
>
{m}
</span>
))}

</div>

<div className="flex gap-3 text-purple-400 text-lg mb-4">

{p.tech.map((t,i)=>(
<span key={i}>{t.icon}</span>
))}

</div>

{isActive && (

<motion.p
initial={{opacity:0}}
animate={{opacity:1}}
className="text-gray-400 text-sm"
>
{p.details}
</motion.p>

)}

</motion.div>

)

})}

</div>

</section>

)

}

export default Projects