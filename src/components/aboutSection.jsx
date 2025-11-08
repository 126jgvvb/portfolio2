import { Briefcase, Code, User } from "lucide-react";
import { cn } from "../utils/utils";

export const AboutSection=()=>{


    return(
        <section id={"about"} className="py-24 px-4 relative" >
            <div className={"container mx-auto mx-w-5xl"} >
            <h2 className={"text-3xl md:text-4xl font-bold mb-12 text-center"} >
            About <span className={"text-primary"} >Me</span>
            </h2>

            <div className={"grid grid-cols-1 md:grid-cols-2 gap-12 items-center"} >
            <div className={"space-y-6"} >
                <h3 className={"text-2xl font-semibold"} >Self driven developer among the rest </h3>

                <p className="text-muted-foreground" >
                A hardworking and self-motivated developer with a strong focus on efficiency, problem-solving, and continuous improvement. I’ve built some personal projects that reflect my commitment to learning, experimentation, and real-world application of technology. With an analytical mindset and a keen interest in how systems and economies work, I take pride in following structured processes, delivering results, and growing through every challenge. I see learning as a key tool for achievement and strive to contribute my skills to forward-thinking organizations that value innovation and dedication.
             </p>
           
                <p className="text-muted-foreground" >
                A hardworking and self-motivated developer with a strong focus on efficiency, problem-solving, and continuous improvement. I’ve built some personal projects that reflect my commitment to learning, experimentation, and real-world application of technology. With an analytical mindset and a keen interest in how systems and economies work, I take pride in following structured processes, delivering results, and growing through every challenge. I see learning as a key tool for achievement and strive to contribute my skills to forward-thinking organizations that value innovation and dedication.
            </p>

                <div className={"flex flex-col sm:flex-row gap-4 pt-4 justify-center"} >
                <a href={"#contact"} className={"cosmic-button"} >
                Contact Me
                </a>

                <a href={""} className={cn("px-6 py-2 rounded-full border border-primary text-primary",
                " hover:bg-primary/10 transition-colors duration-300")} >
                Download CV
                </a>
                </div>
            </div>

                    <div className={"grid grid-cols-1 gap-6"} >
                    <div className={"gradient-border p-6 card-hover"} >
                    <div className={"flex items-start gap-4"} >
                    <div className={"p-3 rounded-full bg-primary/10"} >
                    <Code className="h-6 w-6 text-primary" />
                    </div>

                    <div className={"text-left"} >
                    <h4 className={"font-semibold text-lg"} >Web development</h4>
                    <p>
                        I create responsive websites with an intuitive user experience.
                    </p>
                    </div>
                    </div>
                    </div>

                    <div className={"gradient-border p-6 card-hover"} >
                    <div className={"flex items-start gap-4"} >
                    <div className={"p-3 rounded-full bg-primary/10"} >
                    <User className="h-6 w-6 text-primary" />
                    </div>

                    <div className={"text-left"} >
                    <h4 className={"font-semibold text-lg"} >UI/UX Design</h4>
                    <p>
                        I create responsive websites with an intuitive user experience.
                    </p>
                    </div>
                    </div>
                    </div>

                    <div className={"gradient-border p-6 card-hover"} >
                    <div className={"flex items-start gap-4"} >
                    <div className={"p-3 rounded-full bg-primary/10"} >
                    <Briefcase className="h-6 w-6 text-primary" />
                    </div>

                    <div className={"text-left"} >
                    <h4 className={"font-semibold text-lg"} >UI/UX Design</h4>
                    <p>
                        I create responsive websites with an intuitive user experience.
                    </p>
                    </div>
                    </div>
                    </div>

                    </div>
            </div>

            </div>
        </section>
    )
}