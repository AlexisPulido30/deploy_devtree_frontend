import type { SocialNetwork, UserHandle } from "../types"

type HandleDataProps = {
    data: UserHandle
}
export default function HandleData({ data }: HandleDataProps) {

    const links: SocialNetwork[] = JSON.parse(data.links).filter((link: SocialNetwork) => link.enabled)

    return (
        <div className="space-y-6 text-white">
            <p className="text-5xl font-black text-center">{data.handle}</p>
            {data.image && <img src={data.image} className="max-w-[250px] mx-auto" />}

            <p className="text-lg font-bold text-center">{data.description}</p>
            <div className="flex flex-col items-center w-full mt-20">
                <div className="flex flex-col w-full max-w-xl gap-6">
                    {links.length ?
                        links.map(link => (
                            <a
                                key={link.name}
                                className="flex items-center w-full gap-5 px-5 py-2 bg-white rounded-lg"
                                href={link.url}
                                target="_blank"
                                rel="noreferrer noopener"
                            >
                                <img
                                    src={`/social/icon_${link.name}.svg`}
                                    alt="imagen red social"
                                    className="w-12"
                                />
                                <p className="text-lg font-bold text-black capitalize">
                                    Visita Mi: {link.name}
                                </p>
                            </a>
                        ))
                        : (
                            <p className="text-center">No hay enlaces en este perfil</p>
                        )}
                </div>
            </div>


        </div>
    )
}
