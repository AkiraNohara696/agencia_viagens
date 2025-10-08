import Style from './css/Escocia.module.css'
import ComponenteProps from './ComponenteProps'
import bandeira from '../assets/imagens/Bandeira_Escocia.jpg'

function Escocia(){
    return(

        <section className={Style.fundo_escocia}>
            <h1>Venha conhecer a Escócia!</h1>
            <ComponenteProps 
                lugar="Escocia"
                texto="A Escócia impressiona com suas paisagens naturais deslumbrantes, como as majestosas Terras Altas e o lendário Lago Ness, lar da famosa lenda de Nessie. Sua rica história está presente em cidades como Edimburgo, com seus castelos e ruas antigas, além de locais icônicos como o Castelo de Eilean Donan, cenário de filmes e símbolo das Highlands."
                bandeira={bandeira}
            />

        </section>

    )
}

export default Escocia