import {
FaReact,
FaNodeJs,
FaLaravel,
FaVuejs
} from "react-icons/fa"

import {
SiNestjs,
SiMysql,
SiRedis,
SiTailwindcss
} from "react-icons/si"

import { motion } from "framer-motion"

const skills = [
 {name:"React",icon:<FaReact/>},
 {name:"Vue.js",icon:<FaVuejs/>},
 {name:"Node.js",icon:<FaNodeJs/>},
 {name:"NestJS",icon:<SiNestjs/>},
 {name:"Laravel",icon:<FaLaravel/>},
 {name:"MySQL",icon:<SiMysql/>},
 {name:"Redis",icon:<SiRedis/>},
 {name:"TailwindCSS",icon:<SiTailwindcss/>}
]

const Skills = () => {

 return (

<section id="skills" className="py-32 px-6 max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-16">
Tech Stack
</h2>

<div className="grid md:grid-cols-4 gap-6">

{skills.map((skill)=>(
<motion.div
key={skill.name}
whileHover={{scale:1.08}}
className="flex flex-col items-center justify-center
p-8 rounded-xl
bg-white/5 border border-white/10
hover:border-purple-500
transition glow-blue"
>

<div className="text-4xl mb-4 text-purple-400">
{skill.icon}
</div>

<span className="text-sm text-gray-300">
{skill.name}
</span>

</motion.div>
))}

</div>

</section>

 )

}

export default Skills