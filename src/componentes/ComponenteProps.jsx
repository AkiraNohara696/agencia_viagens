import Style from './css/ComponenteProps.module.css'
import logo from '../assets/imagens/viagens.jpg'

function ComponenteProps({lugar, texto, bandeira}){
    return(
      <div className={Style.corpo_texto}>
        <h2>Venha conhecer este lugar incrivel {lugar}!!</h2>
        <p>{texto}</p>
        <img className={Style.img_props} src={bandeira} alt="logo da firma" />
      </div>
    )
}

export default ComponenteProps