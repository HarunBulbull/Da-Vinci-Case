import { AiOutlineHome } from "react-icons/ai";
import { Link } from "react-router-dom";


const Breadcrumb = ({ title, breadcrumb, image }: { title: string, breadcrumb: { label: string, path: string }[], image: string }) => {
    return (
        <div className="w-full h-[450px] relative select-none">
            <img src={image} className="w-full h-full object-cover object-center" />
            <div className="absolute flex items-center justify-center top-0 left-0 w-full h-full bg-linear-to-t from-black/70 to-black/30">
                <div className="container h-full flex justify-end items-start flex-col">
                    <h1 className="text-white md:text-6xl text-3xl font-black mb-6">{title.toUpperCase()}</h1>
                    <div className="flex gap-4 items-center bg-white/30 backdrop-blur-sm flex p-3 text-sm rounded-t-lg">
                        <Link to="/" className="group p-1 transition-all duration-300"><AiOutlineHome className="text-white group-hover:text-blue-500 transition-all duration-300 w-[15px] h-[15px]" /></Link>
                        <div className="w-[1px] h-[15px] bg-gray-200 rotate-25"></div>
                        {breadcrumb.map((item, index) => (
                            <div key={index} className="flex items-center gap-2">
                                {
                                    item.path ?
                                        <Link to={item.path} className="hover:text-blue-500 p-1 text-white transition-all duration-300 text-xs">{item.label}</Link>
                                        :
                                        <p className="text-white text-xs">{item.label}</p>
                                }
                                {index !== breadcrumb.length - 1 && <div className="w-[1px] h-[15px] bg-gray-200 rotate-25"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Breadcrumb