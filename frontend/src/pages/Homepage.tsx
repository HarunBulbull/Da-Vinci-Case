import { BiFile, BiUser } from 'react-icons/bi';
import Router from '../components/Home/Router';

const Homepage = () => {

  const routes = [
    {
      name: 'Kullanıcılar',
      icon: <BiUser className="w-5 h-5" />,
      path: '/users'
    },
    {
      name: 'Postlar',
      icon: <BiFile className="w-5 h-5" />,
      path: '/posts'
    }
  ]

  return (
    <section className="w-full h-screen flex items-center justify-center bg-[url('/bg.jpg')] bg-cover bg-center">
      <div className="w-full h-full bg-radial from-black/70 to-black flex items-center justify-center">
        <div className="container flex flex-col items-center justify-center">
          <h1 className="lg:text-7xl md:text-5xl text-3xl font-black text-white text-center fadeInUp">DA VINCI BOARD GAME</h1>
          <p className="lg:text-2xl text-base text-gray-300 text-center fadeInUp" style={{ animationDelay: '0.2s' }}>Web Development Assignment - Developer: Harun Bülbül</p>
          <div className="flex md:flex-row flex-col gap-4 items-center justify-center mt-4">
            {routes.map((route, index) => (
              <div key={index} className="fadeInUp" style={{ animationDelay: `${0.4 + (index * 0.2)}s` }}>
                <Router key={route.name} route={route} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Homepage;
