import { motion } from "framer-motion"
import { FaRocket } from "react-icons/fa"

const experiences = [

{
title:"Enterprise Education Platforms",

desc:
"Built and maintained large-scale platforms managing student payments and administrative workflows.",

highlights:[
"Revenue management systems",
"Payment gateway integrations",
"POS machine integrations"
]
},

{
title:"Healthcare Systems",

desc:
"Designed hospital management platforms supporting patient records, billing, and operational workflows.",

highlights:[
"REST APIs",
"WebSocket real-time updates",
"Multi-department workflows"
]
},

{
title:"Enterprise Software Development",

desc:
"Early career focused on enterprise software and migrating legacy systems into scalable web applications.",

highlights:[
"ASP.NET MVC",
"SQL optimization",
"Enterprise SDLC"
]
}

]

const Experience = () => {

return(

<section id="experience" className="py-32 px-6 max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-16">
Experience
</h2>

<div className="grid md:grid-cols-3 gap-8">

{experiences.map((exp,index)=>(

<motion.div
key={index}
whileHover={{y:-6}}

className="
p-8
rounded-xl
bg-white/5
border border-white/10
backdrop-blur-xl
hover:border-purple-500
transition
"
>

<FaRocket className="text-purple-400 text-2xl mb-4"/>

<h3 className="text-lg font-semibold mb-3">
{exp.title}
</h3>

<p className="text-gray-400 text-sm mb-4">
{exp.desc}
</p>

<div className="flex flex-wrap gap-2">

{exp.highlights.map(h=>(
<span
key={h}
className="text-xs border border-purple-500/40 px-2 py-1 rounded"
>
{h}
</span>
))}

</div>

</motion.div>

))}

</div>

</section>

)

}

export default Experience