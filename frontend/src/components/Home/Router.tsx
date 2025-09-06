import { Link } from 'react-router-dom';

const Router = ({route}: {route: {name: string, icon: React.ReactNode, path: string}}) => {
  return (
    <Link to={route.path} className="flex hover:scale-102 text-sm md:text-base transition-all duration-300 items-center justify-center gap-2 bg-black/50 backdrop-blur-sm text-white w-[300px] py-4 rounded-md border-1 border-white/10 ">
        {route.icon}
        {route.name}
    </Link>
  );
};

export default Router;
