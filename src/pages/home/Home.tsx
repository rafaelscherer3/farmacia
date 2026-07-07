import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <div className="bg-emerald-700 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>

                    <div className="flex flex-col gap-4 items-center justify-center py-4">

                        <h2 className='text-5xl font-bold'>
                            Bem vindo à Farmácia do Bonfim!
                        </h2>

                        <p className='text-xl text-center'>
                            Cuidando da sua saúde, porque todo problema tem um fim.
                        </p>

                        <div className="flex justify-around gap-4">

                            <Link 
                                to="/categorias"
                                className="bg-white text-emerald-700 px-4 py-2 rounded-lg font-bold hover:bg-gray-200"
                            >
                                Ver Categorias
                            </Link>

                        </div>

                    </div>

                    <div className="flex justify-center">
                        <img
                            src="https://i.imgur.com/fyfri1v.png"
                            alt="Imagem Farmácia do Bonfim"
                            className='w-2/3'
                        />
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home