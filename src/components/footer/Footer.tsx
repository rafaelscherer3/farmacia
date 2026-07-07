import {
    FacebookLogoIcon,
    InstagramLogoIcon,
    LinkedinLogoIcon
} from "@phosphor-icons/react";

function Footer() {

    const data = new Date().getFullYear();

    return (

        <div className="flex justify-center bg-emerald-700 text-white">

            <div className="container flex flex-col items-center py-4">

                <p className="text-xl font-bold">
                    Farmácia do Bonfim
                </p>

                <p className="italic">
                    Porque todo problema tem um fim.
                </p>

                <p className="mt-2">
                    © {data}
                </p>

                <p className="text-lg mt-2">
                    Acesse nossas redes sociais
                </p>

                <div className="flex gap-3 mt-2">

                    <a href="https://linkedin.com" target="_blank">
                        <LinkedinLogoIcon size={42} weight="bold" />
                    </a>

                    <a href="https://instagram.com" target="_blank">
                        <InstagramLogoIcon size={42} weight="bold" />
                    </a>

                    <a href="https://facebook.com" target="_blank">
                        <FacebookLogoIcon size={42} weight="bold" />
                    </a>

                </div>

            </div>

        </div>

    );
}

export default Footer;