function Home() {

    return (

        <>

            <div className="bg-emerald-700 flex justify-center">

                <div className="container grid grid-cols-2 text-white">

                    <div className="flex flex-col gap-5 items-center justify-center py-8">

                        <h2 className="text-5xl font-bold text-center">
                            Bem-vindo à Farmácia do Bonfim!
                        </h2>

                        <p className="text-xl text-center">
                            Porque todo problema tem seu fim.
                        </p>

                        <p className="text-center">
                            O local certo para compra de remedios controlados, descontrolados, manipulados e ilicitos.
                        </p>

                    </div>

                    <div className="flex justify-center">

                        <img
                            src="https://cdn-icons-png.flaticon.com/512/4320/4320337.png"
                            alt="Farmácia"
                            className="w-2/3"
                        />

                    </div>

                </div>

            </div>

        </>

    );
}

export default Home;