import { ArrowRight, ExternalLink, Github } from "lucide-react"

const projects=[
    {
        id:1,
        title:"Forgery Detection",
        description:"A system for detecting forged documents",
        image:"/projects/project1.png",
        tags:["React","TailwindCSS"],
        demoURL:"#",
        githubURL:"#"
    },
    {
        id:2,
        title:"Twist voucher system",
        description:"A system tracking the wifi usage by clients in various locations",
        image:"/projects/project2.png",
        tags:["React","TailwindCSS"],
        demoURL:"#",
        githubURL:"#"
    },
    {
        id:3,
        title:"Estates mobile app",
        description:"A mobile app for managing estates",
        image:"/projects/project3.jpeg",
        tags:["flutter","dart"],
        demoURL:"#",
        githubURL:"#"
    }
]

export const ProjectSection=()=>{

    return <section id={"projects"} className={"py-24 px-4 relative"} >
        <div className={"container mx-auto max-w-5xl"} >
        <h2 className={"text-3xl md:text-4xl font-bold mb-4 text-center"} >
            Featured <span className={"text-primary"} >Projects</span>
            </h2>

            <p className={"text-center text-muted-foreground mb-12 max-w-2xl mx-auto"} >
            A hardworking and self-motivated developer with a strong focus on efficiency, problem-solving, and continuous improvement. I’ve built some personal projects that reflect my commitment to learning, experimentation, and real-world application of technology. With an analytical mindset and a keen interest in how systems and economies work, I take pride in following structured processes, delivering results, and growing through every challenge. I see learning as a key tool for achievement and strive to contribute my skills to forward-thinking organizations that value innovation and dedication.
            </p>

            <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"} >
                {
                    projects.map((project,key)=>(
                        <div key={key} className={"group bg-card rounded-lg overflow-hidden shadow-xs card-hover"}>
                            <div className={"h-48 overflow-hidden"} >
                                <img src={project.image} alt={project.title} className={"w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 "} />
                            </div>

                            <div className={"p-6"} >
                                <div className={"flex flex-wrap gap-2 mb-4"} >
                                {
                                    project.tags.map((tag,key)=>(
                                        <span key={key} className={"px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary"} >{tag}</span>
                                    ))
                                }
                                </div>
                          

                            <h3 className={"text-xl font-semibold mb-1"} >{project.title}</h3>
                                <p className={"text-muted-foreground text-sm mb-4"} >
                                {project.description}
                                </p>

                                <div className={"flex justify-between items-center"}>
                                    <div className={"flex space-x-3"} >
                                        <a className={"text-foreground/80 hover:text-primary transition-colors duration-300"} target="_blank" href={project.demoURL}><ExternalLink  size={20} /> </a>
                                        <a className={"text-foreground/80 hover:text-primary transition-colors duration-300"} target="_blank" href={project.githubURL}><Github  size={20} /> </a>
                                    </div>
                                </div>
                                </div>
                        </div>
                    ))
                }
            </div>

            <div className={"text-center mt-12"} >
                <a className={"cosmic-button w-fit flex items-center mx-auto gap-2"} 
                target="_blank" href="https://github.com/126jgvvb/"
                >Check My GitHub <ArrowRight size={16} /> </a>
            </div>
        </div>
    </section>
}