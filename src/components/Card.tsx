interface CardProps{
    imagen:string;
    nombre: string;
    personalidad:string;
}

function Card({imagen, nombre, personalidad}: CardProps){
    return(
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
        <img src={imagen}  className="w-full h-auto object-cover" />
        <div className="p-4">
            <h3 className="font-bold  text-lg mb-1">{nombre}</h3>
            <p className="text-sm">{personalidad}</p>
        </div>
    </div>
);
}
export default Card;