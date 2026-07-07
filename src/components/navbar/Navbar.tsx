import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

function Navbar() {

    const navigate = useNavigate();

    const { handleLogout } = useContext(AuthContext);

    function logout() {

        handleLogout();
        alert("Usuário desconectado com sucesso!");
        navigate("/");
    }

    return (

        <div className="w-full flex justify-center py-4 bg-emerald-700 text-white">

            <div className="container flex justify-between text-lg mx-8">

                <Link
                    to="/home"
                    className="text-2xl font-bold"
                >
                    💊 Farmácia do Bonfim
                </Link>

                <div className="flex gap-6 items-center">

                    <Link
                        to="/home"
                        className="hover:underline"
                    >
                        Home
                    </Link>

                    <Link
                        to=""
                        onClick={logout}
                        className="hover:underline"
                    >
                        Sair
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Navbar;