import profilePic from '../../assets/EnterprenuerialPic.jpg';


const Home = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-center relative">
             <div className="text-center z-10 px-4">
                <div className=' flex justify-center items-center'>
                    <img src={profilePic} className="w-35 h-35 md:w-50 md:h-50  z-30 rounded-full object-center shadow-md"  />
                </div>
                <h1 className="text-5xl md:text-7xl font-bold md:6 bg-gradient-to-r from-blue-500 leading-right bg-clip-text text-transparent">
                    Hi, I'm Lasisi
                </h1>
                <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                    I'm a fullstack developer and a mobile app developer who is passionate about bringing your both your web and mobile app idea onto both the web and the 
                    onto the store. My goal is to build solutions that offer both exceptional performance and a delightful user
                    experience
                </p>
                <div className="flex justify-center space-x-4">
                    <a
                    href="#projects"
                    className="bg-blue-500 text-white py-3 px-6 roundeed font-medium transistion relative overlow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(29, 130, 246, 0.4 )]" 
                    >
                     Projects
                    </a>
                      <a
                    href="#projects"
                    className="border border-blue-500/50 text-blue-500 py-3 px-6 roundeed font-medium transistion-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(29, 130, 246, 0.4 )]" 
                    >
                     Contact me
                    </a>


                </div>
             </div>
       </section>
    )
}

export default Home



