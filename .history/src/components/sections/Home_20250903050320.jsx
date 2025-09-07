import EnterprenerialPic from '../../assets/EnterprenuerialPic.jpg'


const Home = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-center relative">
             <div className="text-cnenter z-10 px-4">
                <Img ></Img>
                <h1 className="text-5xl md:text-7xl font-bold md:6 bg-gradient-to-r from-blue-500 leading-right bg-clip-text text-transparent">
                    Hi, I'm Lasisi
                </h1>
                <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                    I'm a mobile app developer who is passionate in bringing your app idea
                    into the store. My goal is to build sulutiosn taht offer both exceptional performance and a delighful user
                    experience
                </p>
             </div>
       </section>
    )
}

export default Home