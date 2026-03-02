interface BotonProps{
    TextBoton: string;
    tipo: string;
}

function Boton({TextBoton, tipo } : BotonProps){
    return(
        <button className={
            tipo ==="prima"? 'px-4 py-2 rounded-lg font-medium transition-colors bg-indigo-600 text-white hover:bg-indigo-700':
            ' px-4 py-2 rounded-lg font-medium transition-colors bg-gray-200 text-gray-800 hover:bg-gray-300'
        }>
            {TextBoton}
        </button>
    );

}

export default Boton